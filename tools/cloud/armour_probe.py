"""One cloud-only hardware frame. The only input is a sealed static package.
Use the managed GPU launcher described in FLOWS.md, never a local render.
"""
import json
from pathlib import Path
import modal

app = modal.App("job-horror-vr-armour")
volume = modal.Volume.from_name("horror-vr-armour-480", create_if_missing=True)
folder = Path("out/work/armour480")
image = (modal.Image.debian_slim(python_version="3.11")
         .pip_install("playwright==1.57.0", "Pillow==11.3.0")
         .run_commands("python -m playwright install --with-deps chromium")
         .add_local_dir(folder / "site", remote_path="/game"))


@app.function(image=image, gpu="T4", cpu=2, memory=4096, timeout=240,
              max_containers=1, retries=0, allow_pickle=False, volumes={"/proof": volume})
def first_frame(seal: str):
    import base64
    import hashlib
    import io
    import re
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
              "volume": "horror-vr-armour-480", "receipt": f"/{ident}/receipt.json"}
    frame = b""
    try:
        root = Path("/game")
        listed = {k: (n, h, t) for k, n, h, t in doc["rows"]}
        assert len(listed) == len(doc["rows"]) == 133
        assert set(listed) == {p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file()}
        for key, (n, h, _) in listed.items():
            file = root / key
            assert file.resolve().is_relative_to(root) and file.stat().st_size == n
            assert sha(file.read_bytes()) == h, key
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
                browser = pw.chromium.launch(channel="chromium", headless=True,
                    args=["--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist",
                          "--enable-gpu-rasterization", "--disable-software-rasterizer",
                          "--enable-gpu", "--disable-dev-shm-usage", "--no-sandbox"])
                page = browser.new_page(viewport={"width": 1280, "height": 720}, service_workers="block")
                page.on("pageerror", lambda e: errors.append(str(e)[:320]))
                page.on("console", lambda m: errors.append(m.text[:320]) if m.type == "error" else None)
                origin = f"http://127.0.0.1:{server.server_port}/"
                page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(
                    (origin, "data:", "blob:")) else r.abort())
                query = dict(mode="capture", take="spot", tier="quest", w=1280, h=720,
                             eye="11.91,0.79,29.23", aim="10.9,0.18,28.7", fov=38,
                             torch=1, copies="all", sound=0, seed=32)
                report["query"] = query
                report["browser"] = browser.version
                page.goto(origin + "?" + urlencode(query), wait_until="load", timeout=60000)
                page.wait_for_function("() => !!window.__game || !!window.__gameError", timeout=20000)
                result = page.evaluate("""async () => {
                    const g = window.__game;
                    const info=await Promise.race([g.ready,new Promise((_,reject)=>
                      setTimeout(()=>reject(Error('Game load exceeded 90 s')),90000))]);
                    const c=document.getElementById('view'), gl=c.getContext('webgl2');
                    const ext=gl.getExtension('WEBGL_debug_renderer_info');
                    const name=ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
                    const copy=window.__play.copies.at('N16');
                    const facts={name,card:info.gl.card,webgl2:info.gl.webgl2,copy,tier:info.tier};
                    if(!name || !/NVIDIA/i.test(name) || /SwiftShader|llvmpipe|softpipe/i.test(name) ||
                       name!==info.gl.card || gl.isContextLost() || info.gl.losses ||
                       !copy.shown || copy.kind!=='gauntlet')return facts;
                    const now=()=>performance.now(), t=now(), draw=g.renderFrame(0);
                    gl.finish();const a=now();
                    const pixels=new Uint8Array(c.width*c.height*4);
                    gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
                    const b=now(), png=await g.png(), z=now();
                    const raw=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',pixels)))
                      .map(x=>x.toString(16).padStart(2,'0')).join('');
                    return {...facts,draw,raw,png,size:[c.width,c.height],lost:gl.isContextLost(),
                      losses:g.info().gl.losses,glError:gl.getError(),ms:{drawAndFinish:a-t,read:b-a,pngAndBase64:z-b}};
                }""")
                data = result.pop("png", "")
                report.update(result)
                report["replies"] = len(seen)
                assert data and result["webgl2"] and "T4" in result["name"], "No verified T4 WebGL frame"
                assert result["tier"] == "quest" and result["size"] == [1280, 720]
                assert not result["lost"] and result["losses"] == result["glError"] == 0
                assert result["draw"]["frame"] == 0 and result["draw"]["triangles"] > 0
                assert seen.count("props/gauntlet.glb") == seen.count(doc["summary"]["asset"]) == 1
                assert not errors, errors
                decoded = base64.b64decode(data, validate=True)
                im = Image.open(io.BytesIO(decoded)).convert("RGBA")
                assert im.size == (1280, 720)
                assert sha(im.transpose(Image.Transpose.FLIP_TOP_BOTTOM).tobytes()) == result["raw"]
                extrema = im.convert("L").getextrema()
                assert extrema[1] - extrema[0] > 30
                report["range"] = list(extrema)
                report["pngSha"] = sha(decoded)
                report["file"] = f"/{ident}/armour.png"
                (dest / "armour.png").write_bytes(decoded)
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
    call = first_frame.spawn((folder / "site.json").read_text())
    print(f"Function call ID: {call.object_id}", flush=True)
