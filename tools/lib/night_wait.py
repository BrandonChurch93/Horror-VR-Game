"""Wait only for this task's existing QA 20 call. No GPU, no mounts, no service."""
import hashlib
import json
from pathlib import Path
import re
import zlib

import modal


app = modal.App("wait-horror-vr-probe")


def unpack(summary, payload, tag):
    if (summary.get("version") != 2 or summary.get("volume") != "horror-vr-probe-timings-v2"
            or not re.fullmatch(r"[a-z0-9-]{4,40}", tag)
            or summary.get("path") != "/" + tag + "/result.json"
            or not re.fullmatch(r"[0-9a-f]{64}", summary.get("hash", ""))
            or not all(type(summary.get(field)) is int and summary[field] >= 0
                       for field in ("bytes", "compressed", "images", "imageBytes"))
            or not summary["bytes"]):
        raise ValueError("wrong call receipt")
    if not isinstance(payload, bytes) or len(payload) != summary["compressed"] or len(payload) > 128 * 1024:
        raise ValueError("wrong payload length")
    if not payload and summary["transport"] == "locator":
        return None
    if summary["transport"] != "zlib" or not 0 < summary["bytes"] <= 2 * 1024 * 1024:
        raise ValueError("invalid report envelope")
    decoder = zlib.decompressobj()
    data = decoder.decompress(payload, summary["bytes"] + 1)
    if (not decoder.eof or decoder.unused_data or decoder.unconsumed_tail
            or len(data) != summary["bytes"] or hashlib.sha256(data).hexdigest() != summary["hash"]):
        raise ValueError("incomplete or corrupt report")
    report = json.loads(data)
    if (report["status"] != summary["status"] or report.get("error") != summary.get("error")
            or report["plan"] != "1b50417113df512488a74a123d246f6784a6bc8d98f11d88948a29b3b57ce9f7"):
        raise ValueError("mismatched report")
    shots = [s for row in report["rows"] for s in row["shots"]]
    if (len(shots) != summary["images"] or len({s["name"] for s in shots}) != len(shots)
            or sum(s["length"] for s in shots) != summary["imageBytes"]):
        raise ValueError("wrong image inventory")
    for s in shots:
        if (not re.fullmatch(r"(?:desktop|quest|pilot)-\d+\.jpg", s["name"])
                or not re.fullmatch(r"[a-f0-9]{64}", s["jpeg"]) or s["length"] <= 0):
            raise ValueError("invalid image metadata")
    return data


@app.local_entrypoint()
def main(call_id: str, out: str, tag: str, timeout: int = 600):
    folder = Path(out).resolve()
    if not folder.is_relative_to(Path("out/work").resolve()) or folder.exists():
        raise ValueError("choose an unused folder in out/work")
    try:
        summary, payload = modal.FunctionCall.from_id(call_id).get(timeout=timeout)
    except TimeoutError:
        print("Still running", flush=True)
        return
    print("Result:", json.dumps(summary), flush=True)
    data = unpack(summary, payload, tag)
    if data is None:
        print("Locator only; no timing or images received.", flush=True)
        return
    folder.mkdir()
    path = folder / "result.json"
    with path.open("xb") as f:
        f.write(data)
    if path.read_bytes() != data:
        raise RuntimeError("local report write failed")
    print("Verified report bytes:", summary["hash"], "Images not retrieved.", flush=True)
