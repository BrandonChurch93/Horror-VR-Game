"""No service imports, job submissions or credentials. Run from the repository root.

python3 -B tools/lib/night_transfer_test.py GAME PLAN [SOFTWARE_DIRECTORY]
"""
import ast
import base64
import hashlib
import json
from pathlib import Path
import sys
import zlib


def helpers(name, names, constants=()):
    """Exercise the exact pure functions without loading the job decorators."""
    src = Path(__file__).with_name(name)
    module = ast.parse(src.read_bytes())
    compile(module, str(src), "exec")
    nodes = []
    for item in module.body:
        if isinstance(item, ast.ImportFrom) or (isinstance(item, ast.Import) and item.names[0].name != "modal"):
            nodes.append(item)
        if isinstance(item, ast.FunctionDef) and item.name in names:
            assert not item.decorator_list
            nodes.append(item)
        if isinstance(item, ast.Assign) and getattr(item.targets[0], "id", "") in constants:
            nodes.append(item)
    env = {}
    exec(compile(ast.Module(body=nodes, type_ignores=[]), str(src), "exec"), env)
    return env


def main(root, plan_path, software=None):
    job = helpers("night_probe.py", {"require", "digest", "packed", "receipt", "verified", "hardware"},
                  {"PLAN", "BUILD", "PACKAGE", "MAX_REPORT", "MAX_RETURN", "VOLUME"})
    unwrap = helpers("night_wait.py", {"unpack"})["unpack"]
    pack, sha, receipt = job["packed"], job["digest"], job["receipt"]
    p = Path(plan_path).read_bytes().rstrip(b"\n")
    assert sha(p) == job["PLAN"]
    plan = json.loads(p)
    script = Path(__file__).with_name("probe-browser.js").read_text()
    assert len(job["verified"](Path(root) / "dist", plan, script)) == 130
    for card in [None, "T4", "NVIDIA", "NVIDIA T40", "NVIDIA T4 SwiftShader",
                 "NVIDIA T4 llvmpipe", "NVIDIA T4 software", "Mesa T4"]:
        assert not job["hardware"](card)
    assert job["hardware"]("ANGLE (NVIDIA, NVIDIA Tesla T4, Vulkan)")
    label = "local-control"
    # The stand-in payload tests transport only. It is deliberately not a
    # hardware report and is never written to the hardware evidence directory.
    data = {"plan": job["PLAN"], "status": "offline-control", "rows": []}
    if software:
        base = Path(software)
        original = (base / "software.json").read_bytes()
        local = json.loads(original)
        assert local["plan"] == job["PLAN"] and local["kind"] == "software-only"
        for row in local["rows"]:
            assert "swiftshader" in row["observed"]["rawCard"].lower()
            for shot in row["shots"]:
                jpeg = (base / shot["name"]).read_bytes()
                assert (sha(jpeg), len(jpeg)) == (shot["jpeg"], shot["length"])
        data["rows"] = local["rows"]
        assert len(data["rows"]) == 3
        print("Software report", sha(original))
    else:
        data["rows"].append({"shots": [{"name": "pilot-120.jpg", "length": 4, "jpeg": sha(b"test")}]})
    # Two full visits, two laps apiece. This intentionally stresses the byte
    # count, not clock validity. Real times must come from the page observer.
    noise = hashlib.shake_256(b"QA 20 transfer control").digest(4 * plan["frames"] * 8)
    data["synthetic"] = [int.from_bytes(noise[i:i+8], "big") / 1e12 for i in range(0, len(noise), 8)]
    payload = pack(data)
    summary, compressed = receipt(payload, label)
    assert unwrap(summary, compressed, label) == payload
    assert 0 < len(compressed) <= job["MAX_RETURN"]
    print("Synthetic transport only:", len(payload), "report bytes,", len(compressed), "compressed,",
          summary["images"], "image entries,", summary["imageBytes"], "image bytes excluded")
    bad = []

    def rejection(s, b=compressed, tag=label):
        try:
            unwrap(s, b, tag)
        except (ValueError, zlib.error):
            bad.append(True)
            return
        raise AssertionError("accepted malformed envelope")

    for key, value in [("version", 1), ("volume", "other"), ("path", "/wrong/result.json"),
                       ("hash", "0"*64), ("bytes", len(payload)-1), ("bytes", len(payload)+1),
                       ("bytes", job["MAX_REPORT"]+1), ("compressed", len(compressed)-1),
                       ("status", "recorded"), ("images", summary["images"]+1),
                       ("imageBytes", summary["imageBytes"]-1), ("transport", "locator")]:
        rejection({**summary, key: value})
    rejection(summary, tag="different-test")
    for altered in [compressed[:-1], compressed+b"!", compressed+compressed, b"", b"not-compressed"]:
        rejection({**summary, "compressed": len(altered)}, altered)
    for edit in ["name", "digest", "duplicate", "plan"]:
        altered = json.loads(payload)
        shots = altered["rows"][0]["shots"]
        if edit == "name":
            shots[0]["name"] = "../shot.jpg"
        elif edit == "digest":
            shots[0]["jpeg"] = "missing"
        elif edit == "duplicate":
            shots.append(shots[0])
        else:
            altered["plan"] = "wrong"
        rejection(*receipt(pack(altered), label))
    failure = pack({"plan": job["PLAN"], "rows": [], "status": "error", "error": "offline error control"})
    assert unwrap(*receipt(failure, label), label) == failure
    huge = base64.b64encode(hashlib.shake_256(b"bounded").digest(2*job["MAX_RETURN"])).decode()
    for extra in [huge, "x" * job["MAX_REPORT"]]:
        big = pack({**data, "extra": extra})
        r, body = receipt(big, label)
        assert r["hash"] == sha(big) and r["transport"] == "locator" and body == b""
        assert unwrap(r, body, label) is None
        rejection({**r, "hash": "missing"}, body)
        rejection({**r, "bytes": -1}, body)
    print("Rejected", len(bad), "bad returns. Error round-trip exact; two oversize cases locator only.")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("run with assertions enabled")
    main(*sys.argv[1:])
