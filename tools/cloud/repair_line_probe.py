"""R639: one private T4, no audio or endpoints. Stop on failed hardware or
first live stereo read. Use one fresh window per input/revision; commit
lossless samples, compact records and receipts after each check.
"""
from hashlib import sha256
import json
from pathlib import Path
import modal

app = modal.App("job-horror-vr-repair-line")
name = "horror-vr-line-486"
volume = modal.Volume.from_name(name, create_if_missing=True)
folder = Path("out/work/line486-stage")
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
        assert len(listed) == len(rec["rows"]) == 134
        files[side] = listed
    assert len(keys) == 136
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


@app.function(image=image, gpu="T4", cpu=2, memory=6144, timeout=600,
              max_containers=1, retries=0, allow_pickle=False, volumes={"/proof": volume})
def examine(seal: bytes, iwer: bytes, programs: bytes, pin: str, code: str):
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
    from PIL import Image
    from playwright.sync_api import sync_playwright

    sha = lambda b: sha256(b).hexdigest()
    assert sha(seal) == pin and sha(programs) == code and sha(iwer) == driver
    doc, tests = json.loads(seal), json.loads(programs)
    ident = doc["trial"]["summary"]["game"]
    assert re.fullmatch("[a-f0-9]{40}", ident)
    dest = Path("/proof") / ident
    dest.mkdir(exist_ok=False)
    entries, payload = {}, {}
    report = {"game": ident, "stage": pin, "programs": code, "ok": False, "entries": entries,
              "volume": name, "receipt": f"/{ident}/receipt.json", "passes": []}

    def compact(obj):
        return (json.dumps(obj, separators=(",", ":"), allow_nan=False) + "\n").encode()

    def checkpoint():
        b = compact(report)
        (dest / "receipt.json").write_bytes(b)
        volume.commit()
        return b

    def store(k, b):
        if k in entries:
            assert payload[k] == b
            return
        f = dest / k
        f.parent.mkdir(exist_ok=True)
        with f.open("xb") as out:
            out.write(b)
        entries[k] = [len(b), sha(b)]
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

    try:
        root = Path("/game")
        allow = verified(seal, root)
        assert tests["driver"] == driver and list(tests["cases"]) == ["left", "right", "key", "release", "full"]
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
                assert not seen
                origin = f"http://127.0.0.1:{server.server_port}/"
                for mode, p in tests["cases"].items():
                    assert sha(p["code"].encode()) == p["program"]
                    n, query = p["eye"], p["query"]
                    assert n in (320, 640) and query["sound"] == 0 and query["tier"] == "quest"
                    for side in ("base", "trial"):
                        label = f"{side}-{mode}"
                        report["active"] = label
                        print("Starting", label, flush=True)
                        summary = doc[side]["summary"]
                        listed = allow[side]
                        seen.clear()
                        page = browser.new_page(viewport={"width": n*2, "height": n},
                                                device_scale_factor=1, service_workers="block")
                        page.add_init_script(script=iwer.decode()+"\n"+tests["init"])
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
                        if p["hand"]:
                            page.evaluate(p["hand"]["fn"], p["hand"]["args"])
                            page.click("#enter-vr")
                            page.wait_for_function("() => window.__gameXR.state().presenting", timeout=20000)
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
                        assert v["device"] == "Meta Quest 3" and v["stop"] is None and v["final"]["phase"] == "night"
                        assert v["shots"] and v["log"] and all(not c["calls"] and c["lit"] for c in v["cams"])
                        assert len(v["shots"]) == (156 if n == 640 else 98 if mode == "key" else 27)
                        v.update(summary=summary, script=summary["js"], version=browser.version, card=card,
                                 iwer=driver, init=sha(tests["init"].encode()), query=query, eye=n, mode=mode,
                                 program=p["program"], commands=p["commands"], errors=[], failed=[], blocked=[],
                                 assets=sorted(seen))
                        record = dict(label=label, gl=answer, load=loaded, seconds=elapsed,
                                      shots=len(v["shots"]), packets=len(v["log"]), feeds=len(v["cams"]))
                        for s in v["shots"]:
                            assert len(s["frames"]) == 1
                            f, row = s["frames"][0], v["log"][s["index"]]
                            a = f["draw"]
                            assert len(a["eyes"]) == 2 and a["step"] == s["step"] == row["game"]["steps"]
                            if a.get("ink"):
                                ink = png(a["ink"])
                                a["ink"] = sha(ink)
                                store(f'{label}/{a["ink"]}.png', ink)
                            data = f.pop("url", None)
                            if not data:
                                continue
                            im = Image.open(io.BytesIO(png(data))).convert("RGB")
                            assert im.size == (2*n, n)
                            f["rgb"] = sha(im.tobytes())
                            hero = (n == 640 and s["step"] == 22567 or mode == "key" and s["step"] == 7204
                                    or s["label"] == "inspect")
                            if hero:
                                record.update(step=s["step"], rgb=f["rgb"], span=first_check(im, f["gl"], n))
                                # Key 7204 is the first falling draw, not an open input.
                                assert a["drawn"] and a["on"] == (mode != "key")
                                if mode in ("left", "right"):
                                    assert row["wheel"]["fault"]["worked"] == 0.5
                                if mode == "release":
                                    assert row["prompt"].endswith("(1.5 s)") and row["game"]["cam"] == 1
                            keep = (hero or n == 640 and s["step"] in (22182, 22447, 22462, 22508, 22509, 22568, 22575, 22597)
                                    or mode == "key" and s["step"] in (7172, 7189, 7199, 7203, 7205, 7210, 7220, 7409)
                                    or s["label"] in ("ready", "grip", "lower", "fall-1", "fall-4", "turn-12", "checked"))
                            if keep:
                                buf = io.BytesIO()
                                im.save(buf, "WEBP", lossless=True, method=3)
                                data = buf.getvalue()
                                assert Image.open(io.BytesIO(data)).convert("RGB").tobytes() == im.tobytes()
                                fn = 'step-'+str(s["step"])+'.webp'
                                f["image"] = dict(file=fn, webp=sha(data))
                                store(label+'/'+fn, data)
                        assert "span" in record and not errors, errors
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
def launch(pin: str, code: str):
    seal = (folder / "site.json").read_bytes()
    iwer, programs = (folder / "iwer.js").read_bytes(), (folder / "tests.json").read_bytes()
    assert sha256(iwer).hexdigest() == driver and sha256(programs).hexdigest() == code
    assert sha256(seal).hexdigest() == pin
    verified(seal, folder.absolute() / "site")
    call = examine.spawn(seal, iwer, programs, pin, code)
    print(f"Function call ID: {call.object_id}", flush=True)
