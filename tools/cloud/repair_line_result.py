"""Wait on one submitted call. Only write files listed in its checked receipt."""
import hashlib
import json
from pathlib import Path
import re
import shutil
import modal

app = modal.App("wait-horror-vr-repair-line")


@app.local_entrypoint()
def main(call_id: str, timeout: int = 525):
    folder = Path("out/work/line486-cloud")
    stage = Path("out/work/line486-stage")
    assert not folder.exists() and not folder.is_symlink()
    ident = json.loads((stage / "site.json").read_bytes())["trial"]["summary"]["game"]
    try:
        result = modal.FunctionCall.from_id(call_id).get(timeout=timeout)
    except TimeoutError:
        print("Still running", call_id, flush=True)
        return
    raw, files = result["receipt"], result["data"]
    report = json.loads(raw)
    sha = lambda b: hashlib.sha256(b).hexdigest()
    assert report["game"] == ident and report["receipt"] == f"/{ident}/receipt.json"
    assert report["volume"] == "horror-vr-line-486"
    assert report["stage"] == sha((stage / "site.json").read_bytes())
    assert report["programs"] == sha((stage / "tests.json").read_bytes())
    assert set(files) == set(report["entries"])
    total = 0
    names = r"(base|trial)-(key|left|right|release|full)/(visit\.json\.gz|[0-9a-f]{64}\.png|step-[0-9]+\.webp)"
    for k, b in files.items():
        assert re.fullmatch(names, k) and report["entries"][k] == [len(b), sha(b)]
        total += (len(b) + 4095) // 4096 * 4096
    print("Receipt", call_id, report["volume"], report["receipt"], sha(raw), len(files), total, flush=True)
    print("Card", report.get("host"), report.get("test"), report.get("browser"), flush=True)
    for t in report["passes"]:
        print("Pair", t["label"], t["step"], t["packets"], t["rgb"], t["seconds"], flush=True)
    print("Result", report["ok"], report["errors"] if "errors" in report else [],
          report.get("active"), report.get("line"), report.get("error"), flush=True)
    assert shutil.disk_usage(".").free > 2101248*1024 + total + 524288
    folder.mkdir()
    with (folder / "receipt.json").open("xb") as f:
        f.write(raw)
    for k, b in files.items():
        path = folder / k
        path.parent.mkdir(exist_ok=True)
        with path.open("xb") as f:
            f.write(b)
        assert path.read_bytes() == b
