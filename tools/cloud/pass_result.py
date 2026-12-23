"""Wait on one submitted call. Only write files listed in its checked receipt."""
import hashlib
import json
from pathlib import Path
import re
import shutil
import modal

app = modal.App("wait-horror-vr-listener-pass")


@app.local_entrypoint()
def main(call_id: str, timeout: int = 780):
    folder = Path("out/work/pass490-cloud")
    stage = Path("out/work/pass490-stage")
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
    root = ident
    if "prefix" in report:
        prefix = report["prefix"]
        first = json.loads(prefix["raw"])
        assert sha(prefix["raw"].encode()) == prefix["sha256"]
        assert first["receipt"] == f"/{ident}/receipt.json" and first["game"] == ident
        assert 1 <= len(first["passes"]) < 21 and first["passes"] == report["passes"][:len(first["passes"])]
        assert all(report["entries"][k] == v for k, v in first["entries"].items())
        print("Verified prefix", prefix["sha256"], first["receipt"], len(first["passes"]), flush=True)
        root += "-remaining"
    assert report["game"] == ident and report["receipt"] == f"/{root}/receipt.json"
    assert report["volume"] == "horror-vr-pass-490"
    assert report["stage"] == sha((stage / "site.json").read_bytes())
    assert report["programs"] == sha((stage / "tests.json").read_bytes())
    assert sorted(files) == report["returned"] and set(files) <= set(report["entries"])
    total, first = 0, {}
    names = r"(base|trial)-(probe|level|down|aisle|back|hide|miss|quiet|covered|safe|safeBack)/(visit\.json\.gz|step-[0-9]+(?:-off)?\.webp)"
    for k, b in files.items():
        assert re.fullmatch(names, k) and report["entries"][k] == [len(b), sha(b)]
        if sha(b) not in first:
            first[sha(b)] = k
            total += (len(b) + 4095) // 4096 * 4096
        else:
            assert files[first[sha(b)]] == b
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
        orig = first[sha(b)]
        if orig == k:
            with path.open("xb") as f:
                f.write(b)
        else:
            assert (folder / orig).read_bytes() == b
            path.hardlink_to(folder / orig)
        assert path.read_bytes() == b
