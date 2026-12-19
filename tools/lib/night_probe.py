"""One private QA 20 job. See FLOWS.md. Only an already verified static site is mounted.

The first real draw must pass before a timed visit can start. No live endpoint,
external browser destination, per-frame capture, interactive night or XR emulation.
"""
import base64
from hashlib import sha256
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import subprocess
from threading import Thread
import time
from urllib.parse import urlsplit
import zlib

import modal


BASE = Path("/home/user/workspace")
OUTPUT = BASE / "evidence"
# A distinct v2 namespace. Never overwrite or query the original run.
VOLUME = "horror-vr-probe-timings-v2"
PROJECT = "job-horror-vr-probe"
PACKAGE = "6b28755026bc0bbaa810c6bcad999cee946377c5c4f11fe0c6d3edd7d38f322e"
BUILD = "8ecbec4b6e2a602e7b6b7004517f0bd011d29b61"
PLAN = "1b50417113df512488a74a123d246f6784a6bc8d98f11d88948a29b3b57ce9f7"
PW = "1.55.0"
# Local design bounds, not a promise about the upstream serialization threshold.
MAX_RETURN = 128 * 1024
MAX_REPORT = 2 * 1024 * 1024


def digest(data):
    return sha256(data).hexdigest()


def packed(obj):
    return json.dumps(obj, separators=(",", ":"), ensure_ascii=False, allow_nan=False).encode()


def require(condition, why):
    if not condition:
        raise ValueError(why)


def receipt(content, tag):
    """No image bodies in the function return, even on the error path.

    A blocked network can prevent the runtime from uploading a large return.
    The committed report already includes each picture's size and SHA-256.
    Return that complete, losslessly compressed report or a small locator.
    """
    report = json.loads(content)
    shots = [s for row in report["rows"] for s in row["shots"]]
    summary = {"version": 2, "status": report["status"], "error": report.get("error"),
               "volume": VOLUME, "path": "/" + tag + "/result.json", "hash": digest(content),
               "bytes": len(content), "images": len(shots), "imageBytes": sum(s["length"] for s in shots)}
    payload = zlib.compress(content, level=6) if len(content) <= MAX_REPORT else b""
    if len(payload) > MAX_RETURN:
        payload = b""
    summary["transport"] = "zlib" if payload else "locator"
    summary["compressed"] = len(payload)
    return summary, payload


def verified(site, plan, script):
    require(digest(packed(plan["list"])) == PACKAGE == plan["manifest"], "package digest")
    require(plan["game"] == BUILD and plan["frames"] == 1800, "wrong revision or lap")
    require(plan["observer"] == digest(script.encode()), "observer mismatch")
    require(plan["names"] == ["desktop", "quest"] and plan["size"] == [1280, 720], "wrong visits")
    files = sorted(site.rglob("*"))
    require(not any(f.is_symlink() for f in files), "symlink in upload")
    names = [p.relative_to(site).as_posix() for p in files if p.is_file()]
    require(names == [r[0] for r in plan["list"]] and len(names) == 130, "inventory mismatch")
    assets = {}
    for name, size, pin, mime in plan["list"]:
        body = (site / name).read_bytes()
        require(len(body) == size and digest(body) == pin, "changed " + name)
        assets[name] = (body, mime)
    require("assets/bank.js" not in assets, "unexpected worker change")
    return assets


app = modal.App(PROJECT)
volume = modal.Volume.from_name(VOLUME, create_if_missing=True)
image = (modal.Image.from_registry(f"mcr.microsoft.com/playwright/python:v{PW}-noble")
         .apt_install("libvulkan1", "vulkan-tools", "libglvnd0", "libegl1", "libgl1",
                      "libglx0", "libgles2", "libgl1-mesa-dri", "fonts-dejavu-core")
         .pip_install("playwright==" + PW)
         .env({"NVIDIA_DRIVER_CAPABILITIES": "all", "TZ": "America/Boise"}))
if modal.is_local():
    # Check *before* constructing the upload, including paths an HTTP visitor would never request.
    local = Path(os.environ["HORROR_GAME"]).resolve(strict=True) / "dist"
    require(not local.is_symlink() and local.is_dir(), "dist must be a real directory")
    observer = Path(__file__).with_name("probe-browser.js").read_text()
    plan_bytes = Path(os.environ["HORROR_PLAN"]).read_bytes().rstrip(b"\n")
    require(digest(plan_bytes) == PLAN, "unexpected plan")
    config = json.loads(plan_bytes)
    verified(local, config, observer)
    image = image.add_local_dir(str(local), remote_path=str(BASE / "game"))


def hardware(card):
    return (isinstance(card, str) and re.search(r"\bT4\b", card, re.I)
            and "nvidia" in card.lower()
            and not re.search("software|swiftshader|llvmpipe|lavapipe|softpipe|subzero", card, re.I))


def loopback(assets, prefix, requests):
    # Only exact keys from the verified manifest. No filesystem fall-through, Vite preview or SPA 200s.
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def do_GET(self):
            path = urlsplit(self.path).path
            key = (path[len(prefix):] or "index.html") if path.startswith(prefix) else "<outside>"
            code = 200 if key in assets else 404
            body, mime = assets.get(key, (b"", "text/plain"))
            requests.append([key, code, len(body)])
            self.send_response(code)
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Type", mime)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

    class Site(ThreadingHTTPServer):
        request_queue_size = 64
    srv = Site(("127.0.0.1", 0), Handler)
    Thread(target=srv.serve_forever, daemon=True).start()
    return srv, "http://127.0.0.1:" + str(srv.server_port) + prefix


def boot(pw, report):
    # Chromium headless Vulkan setup: https://developer.chrome.com/blog/supercharge-web-ai-testing
    # A different backend may be tried only on this same card before visiting the site.
    common = ["--enable-gpu", "--use-gl=angle", "--ignore-gpu-blocklist",
              "--disable-software-rasterizer", "--disable-background-networking",
              "--disable-component-update", "--disable-default-apps", "--disable-extensions",
              "--no-first-run", "--disable-dev-shm-usage"]
    variants = [
        (["--use-angle=vulkan", "--enable-features=Vulkan", "--disable-vulkan-surface"], {}),
        (["--use-angle=gl-egl"], {"EGL_PLATFORM": "surfaceless"}),
        (["--use-angle=gl-egl"], {"EGL_PLATFORM": "surfaceless", "MESA_LOADER_DRIVER_OVERRIDE": "zink",
                                  "GALLIUM_DRIVER": "zink"}),
    ]
    keys = ("HOME", "PATH", "LD_LIBRARY_PATH", "XDG_RUNTIME_DIR", "TMPDIR", "TZ", "VK_ICD_FILENAMES")
    child_env = {key: os.environ[key] for key in keys if key in os.environ}
    for flags, extra in variants:
        item = {"flags": common + flags, "variant": extra}
        report["checks"].append(item)
        browser = None
        try:
            browser = pw.chromium.launch(channel="chromium", headless=True, args=item["flags"],
                                         env={**child_env, **extra}, timeout=20000)
            page = browser.new_page()
            item["version"] = browser.version
            item["output"] = page.evaluate("""() => {
              const c=document.createElement('canvas'); c.width=c.height=8;
              const gl=c.getContext('webgl2',{powerPreference:'high-performance'});
              if(!gl)return null;
              const x=gl.getExtension('WEBGL_debug_renderer_info');
              gl.clearColor(1,0,1,1);gl.clear(gl.COLOR_BUFFER_BIT);
              const a=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,a);
              return {card:x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):null,
                valid:gl.getError()===gl.NO_ERROR&&!gl.isContextLost(), pixel:[...a]};
            }""")
            page.close()
            gl = item["output"]
            if gl and hardware(gl["card"]) and gl["valid"] and gl["pixel"] == [255, 0, 255, 255]:
                return browser
        except Exception as exc:
            item["error"] = str(exc).splitlines()[0][:200]
        if browser:
            browser.close()
    raise RuntimeError("No verified T4 WebGL2 context; no game timings accepted")


def visit(browser, tier, pilot, plan, script, assets, row, images):
    w, h = plan["size"]
    srv, url = loopback(assets, plan["mount"], row["requests"])
    ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1,
                              service_workers="block")
    try:
        def allowed(route):
            req = route.request
            if req.method != "GET" or not req.url.startswith(url):
                row["outside"] += 1
                return route.abort("blockedbyclient")
            return route.continue_()

        def no_socket(socket):
            row["sockets"] += 1
            socket.close()

        ctx.route("**/*", allowed)
        ctx.route_web_socket("**/*", no_socket)
        ctx.add_init_script(script=script)
        page = ctx.new_page()
        page.on("pageerror", lambda err: row["errors"].append(str(err)[:240]))
        page.on("console", lambda msg: row["console"].append(msg.text[:180]) if msg.type == "error" else None)
        row["query"] = "?mode=probe&tier=" + tier + ("&warm=0&frames=2" if pilot else "&warm=1")
        response = page.goto(url + row["query"], wait_until="load", timeout=45000)
        require(response and response.status == 200, "index did not open")
        page.wait_for_function("() => !!window.__play?.probe?.() || (document.getElementById('note')?.textContent||'').includes('Could not start')",
                               polling=200, timeout=80000)
        page.wait_for_function("() => window.__play?.probe?.()?.done === true", polling=400, timeout=205000)
        row["observed"] = data = page.evaluate("() => window.__walkRead()")
        gl, facts = data["info"]["gl"], data["facts"]
        require(gl["webgl2"] and data["webgl2"] and not (gl["lost"] or gl["losses"] or data["lost"]),
                "invalid or lost context")
        require(hardware(gl["card"]) and gl["card"] == facts["card"] == data["rawCard"], "wrong renderer")
        require(data["focus"] == "visible" and not (data["trace"]["hidden"] or data["trace"]["lost"]),
                "hidden page or context loss")
        require(facts["done"] and data["words"] and facts["setting"] == tier and data["info"]["mode"] == "probe",
                "wrong page or missing result")
        require(BUILD.startswith(facts["commit"]) and len(facts["commit"]) >= 7
                and facts["commit"] == data["info"]["commit"], "wrong game")
        require(facts["drew"] == data["drawn"] == [w, h], "resolution changed")
        require(not (row["outside"] or row["sockets"] or row["errors"]), "page error or external request")
        if not pilot:
            require(facts["loaded"]["ran"] and facts["first"]["pictures"] == facts["second"]["pictures"]
                    == plan["frames"] - 1, "walk was shortened")
        for n in ([plan["pilot"]] if pilot else plan["sample"]):
            shot = page.evaluate("o => window.__walkPicture(o)", {
                "frame": n, "frames": plan["frames"], "quality": plan["quality"]})
            data_url = shot.pop("url")
            require(data_url.startswith("data:image/jpeg;base64,"), "not JPEG")
            image_data = base64.b64decode(data_url.partition(",")[2], validate=True)
            require(image_data.startswith(b"\xff\xd8") and image_data.endswith(b"\xff\xd9"), "incomplete image")
            name = ("pilot" if pilot else tier) + "-" + str(n) + ".jpg"
            shot.update(name=name, jpeg=digest(image_data), length=len(image_data))
            row["shots"].append(shot)
            images[name] = image_data
            require(not (shot["error"] or shot["lost"]) and shot["w"] == w and shot["h"] == h
                    and shot["counts"]["calls"] > 0 and shot["counts"]["triangles"] > 0,
                    "invalid in-game draw")
            require(shot["hi"] > shot["lo"] and shot["nonzero"] > 0 and shot["opaque"] == w*h,
                    "blank or transparent picture")
        require(page.evaluate("() => window.__play.probe()") == facts, "post-test draw changed the result")
    finally:
        ctx.close()
        srv.shutdown()
        srv.server_close()


@app.function(image=image, gpu="T4", max_containers=1, retries=0, timeout=600,
              volumes={str(OUTPUT): volume}, block_network=True)
def run_probe(plan, script, tag):
    from playwright.sync_api import sync_playwright

    require(re.fullmatch(r"[a-z0-9-]{4,40}", tag), "invalid run label")
    dest = OUTPUT / tag
    dest.mkdir(exist_ok=False)
    report = {"game": BUILD, "manifest": PACKAGE, "plan": PLAN, "checks": [], "rows": [],
              "status": "initial", "playwright": PW}
    images = {}
    start = time.monotonic()

    def checkpoint():
        for key, val in images.items():
            if not (dest / key).exists():
                (dest / key).write_bytes(val)
            require(digest((dest / key).read_bytes()) == digest(val), "picture write failed")
        report["elapsed"] = round(time.monotonic() - start, 3)
        content = packed(report)
        (dest / "result.json").write_bytes(content)
        volume.commit()
        return content

    try:
        assets = verified(BASE / "game", plan, script)
        report["gpu"] = subprocess.check_output(
            ["nvidia-smi", "--query-gpu=name,driver_version", "--format=csv,noheader"],
            timeout=10, text=True).strip().splitlines()
        require(len(report["gpu"]) == 1 and re.search(r"\bT4\b", report["gpu"][0]), "not one T4")
        runtime = BASE / "runtime"
        runtime.mkdir(exist_ok=True, mode=0o700)
        os.environ["XDG_RUNTIME_DIR"] = str(runtime)
        os.environ["TMPDIR"] = str(runtime)
        icds = sorted(str(f) for d in ["/etc/vulkan/icd.d", "/usr/share/vulkan/icd.d"]
                      for f in Path(d).glob("*nvidia*.json"))
        if icds:
            os.environ["VK_ICD_FILENAMES"] = icds[0]
        report["icds"] = icds
        try:
            vk = subprocess.run(["vulkaninfo", "--summary"], capture_output=True, timeout=15, text=True)
            report["vulkan"] = [s.strip() for s in vk.stdout.splitlines() if "deviceName" in s]
            report["vkExit"] = vk.returncode
        except (OSError, subprocess.TimeoutExpired) as e:
            report["vkError"] = type(e).__name__
        with sync_playwright() as pw:
            browser = boot(pw, report)
            try:
                for pilot, tier in [(True, "desktop"), (False, "desktop"), (False, "quest")]:
                    row = {"pilot": pilot, "tier": tier, "requests": [], "outside": 0, "errors": [],
                           "sockets": 0, "shots": [], "console": []}
                    report["rows"].append(row)
                    visit(browser, tier, pilot, plan, script, assets, row, images)
                    report["status"] = "pilot" if pilot else tier
                    saved = checkpoint()
                    print("Verified", report["status"], row["observed"]["rawCard"], flush=True)
                    # Useful even if the subsequent transfer fails. Never log raw inputs,
                    # account information, launch URLs or image bytes.
                    facts = row["observed"]["facts"]
                    log = {"visit": report["status"], "sha256": digest(saved),
                           "callbacks": len(row["observed"]["trace"]["stamps"]),
                           "size": facts["drew"], "shots": len(row["shots"])}
                    if not pilot:
                        log.update(first=facts["first"], second=facts["second"])
                    print("Checkpoint", packed(log).decode(), flush=True)
            finally:
                browser.close()
        report["status"] = "recorded"
    except Exception as exc:
        report["stoppedAfter"] = report["status"]
        report["status"] = "error"
        report["error"] = type(exc).__name__ + ": " + str(exc).split("\n", 1)[0][:360]
    content = checkpoint()
    summary, payload = receipt(content, tag)
    print("Final receipt", packed(summary).decode(), flush=True)
    return summary, payload


@app.local_entrypoint()
def main(tag: str):
    require(re.fullmatch(r"[a-z0-9-]{4,40}", tag), "new run label required")
    call = run_probe.spawn(config, observer, tag)
    print(f"Function call ID: {call.object_id}", flush=True)
    print(f"Output: {VOLUME} /{tag}/result.json", flush=True)
