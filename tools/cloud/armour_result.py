"""Retrieve a single existing, same-task call. Never starts a new render."""
import hashlib
import json
from pathlib import Path
import modal

app = modal.App("wait-horror-vr-armour")


@app.local_entrypoint()
def main(call_id: str, timeout: int = 360):
    folder = Path("out/work/armour480")
    pin = json.loads((folder / "site.json").read_text())["summary"]
    try:
        result = modal.FunctionCall.from_id(call_id).get(timeout=timeout)
    except TimeoutError:
        print("Still running", call_id, flush=True)
        return
    raw = result["receipt"]
    report = json.loads(raw)
    assert report["game"] == pin["game"] and report["manifest"] == pin["manifest"]
    with (folder / "receipt.json").open("xb") as f:
        f.write(raw)
    print(call_id, raw.decode(), flush=True)
    if report["ok"]:
        image = result["image"]
        assert hashlib.sha256(image).hexdigest() == report["pngSha"]
        with (folder / "armour.png").open("xb") as f:
            f.write(image)
