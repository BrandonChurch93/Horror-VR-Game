"""R643: one private T4 at a time, no audio or endpoints. Stop on failed
hardware or first live stereo read. Commit after every visit. A continuation
reads the verified prefix, repeats only the hardware gate and runs the tail.
"""
from hashlib import sha256
import json
from pathlib import Path
import modal

app = modal.App("job-horror-vr-listener-pass")
name = "horror-vr-pass-490"
volume = modal.Volume.from_name(name, create_if_missing=True)
folder = Path("out/work/pass490-stage")
driver = "954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844"


def verified(seal, root):
    doc = json.loads(seal)
    assert set(doc) == {"base", "trial"} and root.resolve() == root
    files = {}
    keys = set()
    for side, rec in doc.items():
        listed = {}
        for key, n, h, t in rec["rows"]:
            split = side == "trial" and key in (rec["summary"]["asset"], "index.html")
            f = ("trial/" if split else "") + key
            file = root / f
            assert file.resolve() == file and file.is_relative_to(root) and file.stat().st_size == n
            assert sha256(file.read_bytes()).hexdigest() == h, key
            listed[key] = (f, n, h, t)
            keys.add(f)
        assert len(listed) == len(rec["rows"]) == 135
        files[side] = listed
    assert len(keys) == 137
    assert keys == {p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file()}
    return files


image = (modal.Image.from_registry("mcr.microsoft.com/playwright/python:v1.55.0-noble")
         .apt_install("libvulkan1", "vulkan-tools", "libglvnd0", "libegl1", "libgl1",
                      "libglx0", "libgles2", "libgl1-mesa-dri", "fonts-dejavu-core")
         .pip_install("playwright==1.55.0", "Pillow==11.3.0")
         .env({"NVIDIA_DRIVER_CAPABILITIES": "all", "TZ": "America/Boise"}))
if modal.is_local():
    verified((folder / "site.json").read_bytes(), folder.absolute() / "site")
    image = image.add_local_dir(folder / "site", remote_path="/game")


# One bounded call, including the separate look-down, turn and retreat controls.
@app.function(image=image, gpu="T4", cpu=2, memory=6144, timeout=840,
              max_containers=1, retries=0, allow_pickle=False, volumes={"/proof": volume})
def examine(seal: bytes, iwer: bytes, programs: bytes, pin: str, code: str, tail: bool):
    import base64
    import gzip
    import io
    import re
    import os
    import subprocess
    import threading
    import time
    from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
    from urllib.parse import urlencode, urlsplit
    from PIL import Image, ImageChops
    from playwright.sync_api import sync_playwright

    sha = lambda b: sha256(b).hexdigest()
    assert sha(seal) == pin and sha(programs) == code and sha(iwer) == driver
    doc, tests = json.loads(seal), json.loads(programs)
    ident = doc["trial"]["summary"]["game"]
    assert re.fullmatch("[a-f0-9]{40}", ident)
    base = Path("/proof") / ident
    dest = base.with_name(ident + "-remaining") if tail else base
    dest.mkdir(exist_ok=tail)
    entries, payload = {}, {}
    report = {"game": ident, "stage": pin, "programs": code, "ok": False, "entries": entries,
              "volume": name, "receipt": f"/{dest.name}/receipt.json", "passes": []}

    def compact(obj):
        return (json.dumps(obj, separators=(",", ":"), allow_nan=False) + "\n").encode()

    def checkpoint():
        report["returned"] = sorted(payload)
        b = compact(report)
        part = dest / "receipt.next"
        part.write_bytes(b)
        os.replace(part, dest / "receipt.json")
        volume.commit()
        return b

    def store(k, b, send=True):
        if k in entries:
            assert payload[k] == b
            return
        f = dest / k
        f.parent.mkdir(exist_ok=True)
        if f.exists():
            # A platform restart may have saved some frames of an unfinished visit.
            assert tail and f.read_bytes() == b
        else:
            tmp = f.with_suffix(".part")
            tmp.write_bytes(b)
            os.replace(tmp, f)
        entries[k] = [len(b), sha(b)]
        if send:
            payload[k] = b

    def png(text):
        assert text.startswith("data:image/png;base64,")
        return base64.b64decode(text.split(",", 1)[1], validate=True)

    def first_check(im, probes, n):
        assert len(probes) == 2 and im.size == (2*n, n)
        for e, probe in enumerate(probes):
            assert probe["eye"] == ("left", "right")[e]
            assert probe["width"] == probe["height"] == n
            image = im.crop((e*n, 0, (e+1)*n, n)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
            h, light, total = 2166136261, 0, 0
            for p in image.getdata():
                value = sum(p)
                h = ((h ^ value) * 16777619) & 0xffffffff
                light += int(value > 24)
                total += value
            assert hex(h)[2:] == probe["hash"] and light > 0
            assert abs(total / (n*n) / 3 - probe["mean"]) < 1e-8
            assert abs(light / (n*n) - probe["lit"]) < 1e-8
        lo, hi = im.convert("L").getextrema()
        assert hi - lo > 30
        return [lo, hi]

    # Never append to or change the interrupted job's receipt. Keep a byte
    # copy of it for offline verification; the two roots are disjoint.
    completed = set()
    if tail:
        order = ["trial-probe"] + [s+"-"+m for m in list(tests["cases"])[1:] for s in ("base", "trial")]
        raw = (base / "receipt.json").read_bytes()
        first = json.loads(raw)
        assert first["receipt"] == f"/{ident}/receipt.json" and not first["ok"]
        n0 = len(first["passes"])
        assert 1 <= n0 < len(order) and first["active"] == order[n0-1]
        prev = first
        prior = dest / "receipt.json"
        if prior.exists():
            prev = json.loads(prior.read_bytes())
            assert prev["receipt"] == report["receipt"] and prev["prefix"]["sha256"] == sha(raw)
            assert prev["passes"][:n0] == first["passes"]
            assert all(prev["entries"][k] == v for k, v in first["entries"].items())
        assert not prev.get("error") and not prev["errors"]
        assert all(prev[k] == first[k] == report[k] for k in ("game", "stage", "programs", "volume"))
        labels = [p["label"] for p in prev["passes"]]
        assert labels == order[:len(labels)] and n0 <= len(labels) <= len(order)
        completed = set(labels)
        for k, stamp in prev["entries"].items():
            assert k.split("/")[0] in completed and re.fullmatch(r"[a-zA-Z0-9-]+/(visit\.json\.gz|step-\d+(?:-off)?\.webp)", k)
            source = base if k in first["entries"] else dest
            b = (source / k).read_bytes()
            assert [len(b), sha(b)] == stamp
            entries[k] = stamp
            if k in prev["returned"]:
                payload[k] = b
        assert sorted(payload) == prev["returned"]
        report["passes"].extend(prev["passes"])
        report["prefix"] = {"raw": raw.decode(), "sha256": sha(raw), "resumed": len(completed),
                            "probes": [] if prev is first else prev["prefix"]["probes"]}
        print("Verified prefix", len(completed), sha(raw), len(entries), flush=True)

    try:
        root = Path("/game")
        allow = verified(seal, root)
        cases = ["probe", "level", "down", "aisle", "back", "hide", "miss", "quiet", "covered", "safe", "safeBack"]
        assert doc["base"]["summary"]["game"] == "3d66138f95b3646e369e3e799d1b26885cccee81" and doc["base"]["summary"]["game"] != ident
        assert tests["driver"] == driver and list(tests["cases"]) == cases
        listed = {}
        report["host"] = subprocess.check_output(
            ["nvidia-smi", "--query-gpu=name", "--format=csv,noheader"], text=True).strip()
        assert "T4" in report["host"], report["host"]
        seen, errors = [], []
        report["errors"] = errors

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args):
                pass

            def do_GET(self):
                key = urlsplit(self.path).path[1:] or "index.html"
                if key == "favicon.ico":
                    self.send_response(204)
                    self.end_headers()
                    return
                if key not in listed:
                    errors.append("Unexpected path " + key[:160])
                    self.send_error(404)
                    return
                f, n, digest, mime = listed[key]
                payload = (root / f).read_bytes()
                assert len(payload) == n and sha(payload) == digest
                seen.append(key)
                self.send_response(200)
                self.send_header("Content-Type", mime)
                self.send_header("Content-Length", str(n))
                self.end_headers()
                self.wfile.write(payload)

        with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server, sync_playwright() as pw:
            threading.Thread(target=server.serve_forever, daemon=True).start()
            try:
                flags = ["--enable-gpu", "--use-gl=angle", "--ignore-gpu-blocklist",
                         "--disable-software-rasterizer", "--disable-background-networking",
                         "--disable-component-update", "--disable-default-apps", "--disable-extensions",
                         "--no-first-run", "--disable-dev-shm-usage", "--use-angle=vulkan",
                         "--enable-features=Vulkan", "--disable-vulkan-surface"]
                keys = ("HOME", "PATH", "LD_LIBRARY_PATH", "XDG_RUNTIME_DIR", "TMPDIR", "TZ", "VK_ICD_FILENAMES")
                browser = pw.chromium.launch(channel="chromium", headless=True, args=flags,
                    env={k: os.environ[k] for k in keys if k in os.environ}, timeout=25000)
                report.update(browser=browser.version, flags=flags)
                probe = browser.new_page()
                preflight = probe.evaluate("""() => {
                    const c = document.createElement('canvas'); c.width=c.height=8;
                    const errors=[];
                    c.addEventListener('webglcontextcreationerror',e=>errors.push(e.statusMessage));
                    const g=c.getContext('webgl2',{powerPreference:'high-performance',antialias:false});
                    if(!g)return {errors};
                    const x=g.getExtension('WEBGL_debug_renderer_info');
                    g.clearColor(1,0,1,1);g.clear(g.COLOR_BUFFER_BIT);
                    g.scissor(4,0,4,8);g.enable(g.SCISSOR_TEST);
                    g.clearColor(0,1,0,1);g.clear(g.COLOR_BUFFER_BIT);
                    const a=new Uint8Array(8*8*4);
                    g.readPixels(0,0,8,8,g.RGBA,g.UNSIGNED_BYTE,a);
                    return {name:x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):null,
                      valid:g.getError()===g.NO_ERROR&&!g.isContextLost(),bytes:[...a],errors};
                }""")
                probe.close()
                pixels = preflight.pop("bytes", [])
                report["test"] = preflight
                assert preflight.get("valid"), preflight
                card = preflight["name"] or ""
                assert all(x in card for x in ("Vulkan", "NVIDIA", "T4")), card
                assert not re.search("swiftshader|llvmpipe|softpipe", card, re.I), card
                assert pixels == ([255, 0, 255, 255]*4 + [0, 255, 0, 255]*4)*8
                report["test"]["readback"] = sha(bytes(pixels))
                if tail:
                    for key in ("browser", "flags", "test", "host"):
                        assert first[key] == report[key], key
                assert not seen
                origin = f"http://127.0.0.1:{server.server_port}/"
                for mode, p in tests["cases"].items():
                    assert sha(p["code"].encode()) == p["program"]
                    n, query = p["eye"], p["query"]
                    assert n == 640 and query["sound"] == 0 and query["tier"] == "quest"
                    for side in (("trial",) if mode == "probe" else ("base", "trial")):
                        label = f"{side}-{mode}"
                        if label in completed and mode != "probe":
                            continue
                        report["active"] = label
                        print("Starting", label, flush=True)
                        summary = doc[side]["summary"]
                        listed = allow[side]
                        seen.clear()
                        page = browser.new_page(viewport={"width": n*2, "height": n},
                                                device_scale_factor=1, service_workers="block")
                        page.add_init_script(script=iwer.decode()+"\n"+tests["init"])
                        page.add_init_script(script=tests["observeScene"])
                        page.on("pageerror", lambda e: errors.append(str(e)[:320]))
                        page.on("console", lambda m: errors.append(m.text[:320]) if m.type == "error" else None)
                        page.on("requestfailed", lambda r: errors.append(r.url[:180]))
                        page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(
                            (origin, "data:", "blob:")) else r.abort())
                        page.goto(origin + "?" + urlencode(query), wait_until="load", timeout=60000)
                        page.wait_for_function("() => !!window.__game || !!window.__gameError", timeout=20000)
                        loaded = page.evaluate("""async () => {
                            const g = window.__game;
                            const info=await Promise.race([g.ready,new Promise((_,reject)=>
                              setTimeout(()=>reject(Error('Game load exceeded 90 s')),90000))]);
                            const c=document.getElementById('view'), gl=c.getContext('webgl2');
                            const ext=gl.getExtension('WEBGL_debug_renderer_info');
                            const name=ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
                            return {name,commit:info.commit,card:info.gl.card,webgl2:info.gl.webgl2,
                                    tier:info.tier,seed:info.seed,lost:gl.isContextLost(),losses:info.gl.losses,
                                    glError:gl.getError()};
                        }""")
                        assert loaded["webgl2"] and loaded["name"] == loaded["card"] == card
                        assert loaded["commit"] == summary["game"][:7] and loaded["tier"] == "quest"
                        assert loaded["seed"] == query["seed"] and not loaded["lost"]
                        assert loaded["losses"] == loaded["glError"] == 0 and not errors, errors
                        # One real game visit at a time. No held renders, tracking overrides or feed substitutions.
                        start = time.monotonic()
                        raw = page.evaluate("""async () => {
                          const gl = document.getElementById('view').getContext('webgl2');
                          const x = await Promise.race([(""" + p["code"] + """),new Promise((_,reject)=>
                              setTimeout(()=>reject(new Error('visit exceeded 110s')),110000))]);
                          const ext=gl.getExtension('WEBGL_debug_renderer_info');
                          return JSON.stringify({x,renderer:ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
                            err:gl.getError(),lost:gl.isContextLost(),losses:window.__game.info().gl.losses});
                        }""")
                        elapsed = time.monotonic()-start
                        answer = json.loads(raw)
                        v = answer.pop("x")
                        page.close()
                        assert answer == {"renderer": card, "err": 0, "lost": False, "losses": 0}, answer
                        assert seen.count(summary["asset"]) == seen.count("index.html") == 1 and not errors, errors
                        assert v["device"] == "Meta Quest 3" and v["stop"] is None and v["final"]["phase"] == ("caught" if p["caught"] else "night")
                        assert len(v["log"]) == p["packets"] and len(v["ticks"]) == p["last"]
                        assert [s["step"] for s in v["shots"]] == p["marks"]
                        assert len(v["shots"]) == len(p["marks"]) and bool(v["interruption"]) == p["caught"]
                        assert seen.count("props/rack.glb") == 1
                        assert v["first"]["player"]["room"] == "office" and v["first"]["seed"] == 27
                        v.update(summary=summary, script=summary["js"], version=browser.version, card=card,
                                 iwer=driver, sceneReader=sha(tests["observeScene"].encode()), init=sha(tests["init"].encode()), query=query, eye=n, mode=mode,
                                 program=p["program"], commands=p["commands"], errors=[], failed=[], blocked=[],
                                 assets=sorted(seen))
                        record = dict(label=label, gl=answer, load=loaded, seconds=elapsed,
                                      shots=len(v["shots"]), packets=len(v["log"]), ticks=len(v["ticks"]))
                        for s in v["shots"]:
                            study = s["step"] in p["inspect"]
                            assert [f["mask"] for f in s["frames"]] == ([0, 2] if study else [0])
                            f, row = s["frames"][0], v["log"][s["index"]]
                            k = s["step"]
                            assert len(f["gl"]) == 2 and row["k"] == k
                            if p["caught"] and k >= 3016:
                                assert row["phase"] == "caught" and row["catch"]["steps"] == k - 3016
                            else:
                                assert row["now"]["k"] == k
                            assert f["mask"] == 0 and not f["draws"]["omit"] and not f["draws"]["error"]
                            assert f["draws"]["canvas"] > 0 and not f["draws"]["skipped"]
                            im = Image.open(io.BytesIO(png(f.pop("url")))).convert("RGB")
                            assert im.size == (2*n, n)
                            f["rgb"] = sha(im.tobytes())
                            f["eyes"] = [sha(im.crop((j*n, 0, (j+1)*n, n)).tobytes()) for j in (0, 1)]
                            # A live stereo read against the engine's GL probe comes before any full route.
                            if k == 2442:
                                sample = row["now"]
                                assert sample["mode"] == "patrol" and sample["copy"]["code"] == "N15"
                                assert sample["copy"]["kind"] == "rack"
                                assert len(sample["parts"]) == 3
                                assert {"left", "right", "torch", "world"} == set(sample["tools"])
                                record.update(step=k, rgb=f["rgb"], span=first_check(im, f["gl"], n))
                            # The omitted exposure is diagnostic only. The browser has
                            # already required byte-identical recovery of the live PNG.
                            def save(view, image, suffix):
                                assert image.size == (2*n, n) and len(view["gl"]) == 2
                                buf = io.BytesIO()
                                image.save(buf, "WEBP", lossless=True, method=3)
                                data = buf.getvalue()
                                assert Image.open(io.BytesIO(data)).convert("RGB").tobytes() == image.tobytes()
                                fn = "step-"+str(k)+suffix+".webp"
                                view["image"] = dict(file=fn, webp=sha(data), rgb=view["rgb"])
                                store(label+"/"+fn, data, k in p["take"][side])

                            save(f, im, "")
                            if study:
                                assert s["restore"]["gl"] == f["gl"] and s["restore"]["identical"]
                                off = s["frames"][1]
                                assert off["frame"] > f["frame"] and off["frame"] < s["restore"]["frame"]
                                assert not off["draws"]["error"] and off["draws"]["canvas"] > 0
                                empty = Image.open(io.BytesIO(png(off.pop("url")))).convert("RGB")
                                off["rgb"] = sha(empty.tobytes())
                                off["eyes"] = [sha(empty.crop((j*n, 0, (j+1)*n, n)).tobytes()) for j in (0, 1)]
                                save(off, empty, "-off")
                                red, green, blue = ImageChops.difference(im, empty).split()
                                delta = ImageChops.lighter(ImageChops.lighter(red, green), blue)
                                s["impact"] = []
                                for j in (0, 1):
                                    channel = delta.crop((j*n, 0, (j+1)*n, n))
                                    h = channel.histogram()
                                    s["impact"].append(dict(count=sum(h[1:]), over9=sum(h[10:]),
                                                             box=channel.getbbox(), peak=channel.getextrema()[1]))
                                assert all((d["count"] == 0) == (a == b)
                                           for d, a, b in zip(s["impact"], f["eyes"], off["eyes"]))
                        assert "span" in record and not errors, errors
                        if mode == "probe" and tail:
                            # Verify this allocation too. Do not replace the
                            # prefix's gate or count this visit in a pair.
                            old = json.loads(gzip.decompress(payload[label+"/visit.json.gz"]))
                            for key in ("ticks", "beats", "commands", "summary", "program", "iwer"):
                                assert v[key] == old[key], key
                            assert record["rgb"] == first["passes"][0]["rgb"]
                            report["prefix"]["probes"].append(record)
                            checkpoint()
                            print("Continuation probe verified", record["rgb"], flush=True)
                            continue
                        store(label+"/visit.json.gz", gzip.compress(compact(v), compresslevel=6, mtime=0))
                        report["passes"].append(record)
                        checkpoint()
                        print(label, "verified", record["step"], record["packets"], record["rgb"], flush=True)
                browser.close()
                report["active"] = None
                report["ok"] = True
            finally:
                server.shutdown()
    except Exception as e:
        import traceback
        report["error"] = type(e).__name__ + ": " + str(e)[:480]
        report["line"] = traceback.extract_tb(e.__traceback__)[-1].lineno
        report["ok"] = False
    receipt = checkpoint()
    print("Committed", name, report["receipt"], report["ok"], report.get("error"), flush=True)
    return {"receipt": receipt, "data": payload}


@app.local_entrypoint()
def launch(pin: str, code: str, tail: bool = False):
    seal = (folder / "site.json").read_bytes()
    iwer, programs = (folder / "iwer.js").read_bytes(), (folder / "tests.json").read_bytes()
    assert sha256(iwer).hexdigest() == driver and sha256(programs).hexdigest() == code
    assert sha256(seal).hexdigest() == pin
    verified(seal, folder.absolute() / "site")
    call = examine.spawn(seal, iwer, programs, pin, code, tail)
    print(f"Function call ID: {call.object_id}", flush=True)
