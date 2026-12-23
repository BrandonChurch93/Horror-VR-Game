"""One sealed R635B WebXR game check on a T4. No endpoint, sound or film.
Run the private T4 Vulkan canvas readback first. Inspect a single unmasked
checkpoint after three repairs and the longer throw, using normal controls.
"""
from hashlib import sha256
import json
from pathlib import Path
import modal

app = modal.App("job-horror-vr-h12")
name = "horror-vr-h12-482"
volume = modal.Volume.from_name(name, create_if_missing=True)
folder = Path("out/work/tent482-stage")
pin = "7fa4deb564265b1aadad7171be184577351ba2a1db6e176833284ae1eb1c0b30"
driver = "954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844"
script = "0d2dd235e19914383e9c2fae7028e760294f1981056fdee21ae324300d2658a7"


def verified(seal, root):
    assert sha256(seal).hexdigest() == pin
    doc = json.loads(seal)
    listed = {k: (n, h, t) for k, n, h, t in doc["rows"]}
    assert len(listed) == len(doc["rows"]) == 133
    assert root.resolve() == root and not root.is_symlink()
    assert set(listed) == {p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file()}
    for key, (n, h, _) in listed.items():
        file = root / key
        assert file.resolve() == file and file.is_relative_to(root) and file.stat().st_size == n
        assert sha256(file.read_bytes()).hexdigest() == h, key
    return listed


image = (modal.Image.from_registry("mcr.microsoft.com/playwright/python:v1.55.0-noble")
         .apt_install("libvulkan1", "vulkan-tools", "libglvnd0", "libegl1", "libgl1",
                      "libglx0", "libgles2", "libgl1-mesa-dri", "fonts-dejavu-core")
         .pip_install("playwright==1.55.0", "Pillow==11.3.0")
         .env({"NVIDIA_DRIVER_CAPABILITIES": "all", "TZ": "America/Boise"}))
if modal.is_local():
    verified((folder / "site.json").read_bytes(), folder.absolute() / "site")
    image = image.add_local_dir(folder / "site", remote_path="/game")


@app.function(image=image, gpu="T4", cpu=2, memory=4096, timeout=360,
              max_containers=1, retries=0, allow_pickle=False, volumes={"/proof": volume})
def first_frame(seal: bytes, iwer: bytes, code: bytes):
    import base64
    import hashlib
    import io
    import re
    import os
    import subprocess
    import threading
    from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
    from urllib.parse import urlencode, urlsplit
    from PIL import Image
    from playwright.sync_api import sync_playwright

    doc = json.loads(seal)
    ident = doc["summary"]["game"]
    assert re.fullmatch("[a-f0-9]{40}", ident)
    dest = Path("/proof") / ident
    dest.mkdir(exist_ok=False)
    sha = lambda b: hashlib.sha256(b).hexdigest()
    report = {"game": ident, "manifest": doc["summary"]["manifest"], "ok": False,
              "volume": name, "receipt": f"/{ident}/receipt.json"}
    frame = b""
    try:
        assert sha(iwer) == driver and sha(code) == script
        report.update(iwer=driver, script=script)
        root = Path("/game")
        listed = verified(seal, root)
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
                n, digest, mime = listed[key]
                payload = (root / key).read_bytes()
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
                page = browser.new_page(viewport={"width": 1280, "height": 640},
                                        device_scale_factor=1, service_workers="block")
                page.add_init_script(script=iwer.decode() + """
                    ;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});
                    h.installRuntime({forceInstall:true});window.__headset=h;}""")
                page.on("pageerror", lambda e: errors.append(str(e)[:320]))
                page.on("console", lambda m: errors.append(m.text[:320]) if m.type == "error" else None)
                origin = f"http://127.0.0.1:{server.server_port}/"
                page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(
                    (origin, "data:", "blob:")) else r.abort())
                query = dict(mode="live", tier="quest", seed=32, sound=0, xrlight="right")
                report["query"] = query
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
                report.update(loaded)
                assert loaded["webgl2"] and loaded["name"] == loaded["card"] == card
                assert loaded["commit"] == ident[:7] and loaded["tier"] == "quest" and loaded["seed"] == 32
                assert not loaded["lost"] and loaded["losses"] == loaded["glError"] == 0
                assert not errors, errors
                # Evaluate the pinned driver on the page; return just one normal picture.
                # No changes to controls, actor visibility or the emulated camera.
                result = page.evaluate("""async () => {
                    const g=window.__game, gl=document.getElementById('view').getContext('webgl2');
                    const t=performance.now();
                    const x=await (""" + code.decode() + """);
                    if (x.stop)throw Error('Stopped: '+JSON.stringify(x.stop).slice(0,200));
                    const s=x.shots.find(a=>a.label==='step-40201'), r=x.log[s.index];
                    const f=s.frames[0], q=x.interruption;
                    if(f.frame!==r.count||f.draws.omit||!f.draws.canvas||r.game.steps!==s.step||
                       r.game.phase!=='hidden'||r.views!==2||r.pulses!==5||r.actors[2].id!=='listener'||
                       r.veil.dark!==0||r.tabletState||x.first.seed!==32||x.final.phase!=='title'||
                       x.before.phase!=='title'||x.log.some(a=>a.draws.error))
                       throw Error('Live checkpoint did not match recorded route');
                    const ext=gl.getExtension('WEBGL_debug_renderer_info');
                    return {png:f.url,glError:gl.getError(),lost:gl.isContextLost(),losses:g.info().gl.losses,
                        renderer:ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
                        routeMs:performance.now()-t,frame:{k:s.step,at:r.t,phase:r.game.phase,views:r.views,
                        device:x.device,cover:r.player.hidden,mode:r.actors[2].mode,head:r.head,
                        under:r.hide.under,soft:r.hide.soft.under,light:r.torch.on,words:f.words,
                        packets:x.log.length,callbacks:x.beats.length,errors:f.draws.error,mask:f.mask,
                        result:q.phase,win:q.result.win,night:q.t,repairs:q.result.jobs,gl:f.gl}};
                }""")
                data = result.pop("png", "")
                report.update(result)
                report["replies"] = len(seen)
                assert data and result["renderer"] == card
                assert not result["lost"] and result["losses"] == result["glError"] == 0
                assert seen.count("props/gauntlet.glb") == seen.count(doc["summary"]["asset"]) == 1
                assert not errors, errors
                f = result["frame"]
                assert f["cover"] == "H12" and f["mode"] == "search" and f["at"] == 670
                assert f["under"] == 0.30 and f["soft"] == 0.025 and not f["light"]
                assert f["win"] and f["repairs"] == ["J1", "J12", "J6"] and f["errors"] == 0
                assert data.startswith("data:image/png;base64,")
                decoded = base64.b64decode(data.split(",", 1)[1], validate=True)
                im = Image.open(io.BytesIO(decoded)).convert("RGB")
                assert im.size == (1280, 640)
                report["rgb"] = sha(im.tobytes())
                assert len(f["gl"]) == 2
                for e, probe in enumerate(f["gl"]):
                    assert probe["eye"] == ("left", "right")[e]
                    assert probe["width"] == probe["height"] == 640
                    pixels = im.crop((e*640, 0, (e+1)*640, 640)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
                    h, light, total = 2166136261, 0, 0
                    for p in pixels.getdata():
                        value = sum(p)
                        h = ((h ^ value) * 16777619) & 0xffffffff
                        light += int(value > 24)
                        total += value
                    assert hex(h)[2:] == probe["hash"] and 0 < light < 640*640
                    assert total / (640*640) / 3 == probe["mean"] and light / (640*640) == probe["lit"]
                extrema = im.convert("L").getextrema()
                assert extrema[1] - extrema[0] > 30
                report["range"] = list(extrema)
                report["pngSha"] = sha(decoded)
                report["file"] = f"/{ident}/tent.png"
                (dest / "tent.png").write_bytes(decoded)
                frame = decoded
                browser.close()
                report["ok"] = True
            finally:
                server.shutdown()
    except Exception as e:
        report["error"] = type(e).__name__ + ": " + str(e)[:700]
        report["ok"] = False
    receipt = (json.dumps(report, sort_keys=True, separators=(",", ":")) + "\n").encode()
    (dest / "receipt.json").write_bytes(receipt)
    volume.commit()
    print(receipt.decode(), flush=True)
    # Organization volumes cannot be read by the personal file command.
    return {"receipt": receipt, "image": frame}


@app.local_entrypoint()
def launch():
    seal = (folder / "site.json").read_bytes()
    verified(seal, folder.absolute() / "site")
    iwer, code = (folder / "iwer.js").read_bytes(), (folder / "check.js").read_bytes()
    assert sha256(iwer).hexdigest() == driver and sha256(code).hexdigest() == script
    call = first_frame.spawn(seal, iwer, code)
    print(f"Function call ID: {call.object_id}", flush=True)
