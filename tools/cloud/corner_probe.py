"""One sealed R638 WebXR game check on a T4. No endpoint, sound or film.
Run the private T4 Vulkan canvas readback first. Inspect a single unmodified
checkpoint looking out of H11 after the sprint, using normal controls.
Use the sealed R638 build with the identical unaltered R637 input prefix.
"""
from hashlib import sha256
import json
from pathlib import Path
import modal

app = modal.App("job-horror-vr-corner")
name = "horror-vr-h11-485"
volume = modal.Volume.from_name(name, create_if_missing=True)
folder = Path("out/work/corner485-stage")
pin = "536250f57110d679f6907af0731eb618e354d36016a8f2a131b7ae9abe02aaaf"
driver = "954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844"
script = "cbffa41bbc93f5f652ada4801dfb10191dac83ccf95c0caaf18512cafe840362"


def verified(seal, root):
    assert sha256(seal).hexdigest() == pin
    doc = json.loads(seal)
    listed = {k: (n, h, t) for k, n, h, t in doc["rows"]}
    assert len(listed) == len(doc["rows"]) == 134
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
                query = dict(mode="live", tier="quest", seed=1, sound=0, xrlight="right")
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
                assert loaded["commit"] == ident[:7] and loaded["tier"] == "quest" and loaded["seed"] == 1
                assert not loaded["lost"] and loaded["losses"] == loaded["glError"] == 0
                assert not errors, errors
                # Evaluate the pinned driver on the page; return just one normal picture.
                # No changes to controls, actor visibility or the emulated camera.
                result = page.evaluate("""async () => {
                    const g=window.__game, gl=document.getElementById('view').getContext('webgl2');
                    const t=performance.now();
                    const x=await (""" + code.decode() + """);
                    if (x.stop)throw Error('Stopped: '+JSON.stringify(x.stop).slice(0,200));
                    const s=x.shots[0],r=x.log[s.index],f=s.frames[0],n=r.now;
                    if(x.shots.length!==1||s.step!==2821||f.frame!==r.frame||f.draws.omit||
                       !f.draws.canvas||r.game.steps!==s.step||r.game.phase!=='hidden'||r.views!==2||
                       f.veil.dark!==0||f.veil.cut!==0||n.torch||n.item.drawn!=='fallen'||
                       n.inside!==10||n.mode!=='search'||r.grip.code!=='H11'||r.grip.mode!=='out'||
                       !r.figure.shown||r.pulses!==1||s.frames.length!==1||f.mask!==0||
                       !n.copy.shown||n.copy.kind!=='shield'||n.copy.code!=='N17'||n.item.canThrow||
                       x.first.seed!==1||x.final.phase!=='night'||x.log.length!==117||x.beats.length!==189||
                       x.before.phase!=='title'||x.log.some(a=>a.draws.error))
                       throw Error('Live checkpoint did not match recorded route');
                    const ext=gl.getExtension('WEBGL_debug_renderer_info');
                    return {png:f.url,glError:gl.getError(),lost:gl.isContextLost(),losses:g.info().gl.losses,
                        renderer:ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
                        routeMs:performance.now()-t,frame:{k:s.step,at:n.t,phase:r.game.phase,views:r.views,
                        device:x.device,mode:n.mode,head:r.head,place:n.at,grip:r.grip,copy:n.copy,
                        actor:n.actor,figure:r.figure,hidden:n.inside,prompt:r.prompt,pulses:r.pulses,
                        drawn:n.item.drawn,light:n.torch,words:f.words,packets:x.log.length,
                        callbacks:x.beats.length,errors:f.draws.error,mask:f.mask,result:x.final.phase,gl:f.gl}};
                }""")
                data = result.pop("png", "")
                report.update(result)
                report["replies"] = len(seen)
                assert data and result["renderer"] == card
                assert not result["lost"] and result["losses"] == result["glError"] == 0
                assert seen.count("props/shield.glb") == seen.count("props/gauntlet.glb") == seen.count(doc["summary"]["asset"]) == 1
                assert not errors, errors
                f = result["frame"]
                assert f["place"] == [0.9, 13.9] and f["copy"]["code"] == "N17"
                assert f["figure"]["shown"] and f["grip"]["code"] == "H11" and f["words"]
                assert f["mode"] == "search" and f["at"] == 47 and not f["light"] and f["errors"] == 0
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
                report["file"] = f"/{ident}/h11.png"
                (dest / "h11.png").write_bytes(decoded)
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
    iwer, code = (folder / "iwer.js").read_bytes(), Path("out/work/corner485-check.js").read_bytes()
    assert sha256(iwer).hexdigest() == driver and sha256(code).hexdigest() == script
    call = first_frame.spawn(seal, iwer, code)
    print(f"Function call ID: {call.object_id}", flush=True)
