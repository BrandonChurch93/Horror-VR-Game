"""Retrieve a single existing, same-task call. Never starts a new render."""
import hashlib
import json
from pathlib import Path
import modal

app = modal.App("wait-horror-vr-tent")


@app.local_entrypoint()
def main(call_id: str, timeout: int = 360):
    folder = Path("out/work/tent481-cloud")
    assert not folder.exists()
    pin = json.loads(Path("out/work/armour480/site.json").read_bytes())["summary"]
    try:
        result = modal.FunctionCall.from_id(call_id).get(timeout=timeout)
    except TimeoutError:
        print("Still running", call_id, flush=True)
        return
    raw = result["receipt"]
    report = json.loads(raw)
    assert report["game"] == pin["game"] and report["manifest"] == pin["manifest"]
    assert report["volume"] == "horror-vr-tent-481" and report["receipt"] == f'/{pin["game"]}/receipt.json'
    folder.mkdir()
    with (folder / "receipt.json").open("xb") as f:
        f.write(raw)
    print(call_id, raw.decode(), flush=True)
    if report["ok"]:
        assert report["test"]["valid"] and report["test"]["name"] == report["name"] == report["card"]
        assert report["test"]["readback"] == hashlib.sha256(bytes(([255, 0, 255, 255]*4 + [0, 255, 0, 255]*4)*8)).hexdigest()
        assert report["file"] == f'/{pin["game"]}/armour.png'
        image = result["image"]
        assert hashlib.sha256(image).hexdigest() == report["pngSha"]
        with (folder / "armour.png").open("xb") as f:
            f.write(image)
