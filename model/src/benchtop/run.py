"""Run the real pipeline once and save the result for the demo to replay.

The demo page never fakes a result: it replays a JSON file written here by an
actual model run. Re-run this to refresh it.

  uv run python run_demo.py --model models/cellgemma-e4b-mlx-8bit            # one cell
  uv run python run_demo.py --model ... --cells 20 --out demo/runs/spread.json  # precision

With --cells > 1 the same perturbation runs across that many different real cells,
which is the one quantitative claim we can make from shipped data: how consistent
the prediction is. Not accuracy — no ground truth ships.
"""

from __future__ import annotations

import argparse
import json
import platform
import subprocess
import time
from datetime import datetime, timezone
from pathlib import Path

from . import cellgemma as cg


def machine() -> dict:
    def sysctl(key: str) -> str:
        try:
            return subprocess.run(
                ["sysctl", "-n", key], capture_output=True, text=True, timeout=5
            ).stdout.strip()
        except Exception:
            return "unknown"

    mem = sysctl("hw.memsize")
    return {
        "chip": sysctl("machdep.cpu.brand_string"),
        "memory_gb": round(int(mem) / 1e9) if mem.isdigit() else None,
        "os": f"{platform.system()} {platform.release()}",
        "runtime": "MLX (Apple silicon)",
    }


def _trace(p: "cg.Prediction", _unused=None) -> dict:
    """Pull the workbench's step-by-step trace out of the prompt that was sent.

    Everything here is sliced from `p.prompt`, which `predict()` captured on the way
    into the model. Nothing is recomputed, so a reader can check the displayed trace
    against the recorded prompt and raw output and find them consistent.
    """
    prompt = p.prompt
    if not prompt:
        raise ValueError(
            "Prediction carries no prompt. A trace must come from the prompt that was "
            "sent, not one rebuilt afterwards."
        )
    src = prompt.split("Source: ", 1)[1].split("\n", 1)[0]
    mean = prompt.split("Mean Global prediction: ", 1)[1].split("\n", 1)[0]
    preamble = prompt.split("\n\n", 1)[0]
    return {
        # How this trace was obtained, so the workbench can say so rather than imply it.
        "origin": "captured-at-generation",
        "perturbation": p.perturbation,
        "cell_id": p.cell_id,
        "cell_top_genes": " ".join(src.split()[:14]),
        "preamble_head": preamble[:96] + "…",
        "source_head": " ".join(src.split()[:16]) + " …",
        "source_n": len(src.split()),
        "meanshift_head": " ".join(mean.split()[:16]) + " …",
        "prompt_chars": len(prompt),
        # Genes detected in the *control* cell — the starting state, not the prediction.
        # predicted_lfc is predicted_expr - ctrl_expr, so the control recovers exactly.
        "nonzero_genes": int(((p.predicted_expr - p.predicted_lfc) > 0).sum()),
    }


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", required=True, help="path to the converted MLX model")
    ap.add_argument("--example", default="panobinostat", choices=list(cg.EXAMPLES))
    ap.add_argument("--cells", type=int, default=1, help="how many real cells to run")
    ap.add_argument("--max-tokens", type=int, default=8192)
    ap.add_argument("--out", default=None)
    args = ap.parse_args()

    ex = cg.EXAMPLES[args.example]
    pert = ex["perturbation_text"] or cg.myc_knockdown_text()
    dataset = ex["dataset"]
    quant = "8-bit" if "8bit" in args.model else "4-bit" if "4bit" in args.model else "bf16"

    print(f"loading {args.model} …")
    t0 = time.perf_counter()
    model = cg.Model(args.model).load()
    load_s = time.perf_counter() - t0
    print(f"  loaded in {load_s:.1f}s")

    runs = []
    for i in range(args.cells):
        print(f"cell {i + 1}/{args.cells} …", end="", flush=True)
        p = cg.predict(
            model, dataset, pert, cell_idx=i, max_tokens=args.max_tokens, quantization=quant
        )
        print(f" {p.seconds:.1f}s, {p.n_up} up / {p.n_down} down")
        runs.append(p)

    first = runs[0]
    meta = cg.DATASETS[dataset]
    payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "model": {
            "id": cg.HF_MODEL_ID,
            "quantization": quant,
            "license": "Apache-2.0",
            "released": "2026-12-01",
            "load_seconds": round(load_s, 1),
            # Google: 4-bit "intended for lightweight demos — accuracy not formally
            # benchmarked". Carried through to the page so it cannot be lost.
            "quantization_caveat": (
                "Google's inference guide states 4-bit quantization is intended for "
                "lightweight demos and its accuracy has not been formally benchmarked."
            )
            if quant == "4-bit"
            else None,
        },
        "machine": machine(),
        "case": {
            "label": ex["label"],
            "dataset": dataset,
            "cell_line": meta["cell_line"],
            "tissue": meta["tissue"],
            "cellosaurus": meta["cellosaurus"],
            "perturbation_text": pert,
            "source": "Documented example from the google/cellgemma-e4b model card",
        },
        "cells_run": len(runs),
        "timing": {
            "median_seconds": round(sorted(r.seconds for r in runs)[len(runs) // 2], 2),
            "total_seconds": round(sum(r.seconds for r in runs), 2),
        },
        "first_run": first.to_dict(),
        "raw_output_excerpt": first.raw_output[:600],
        # The trace the workbench shows. Every field is lifted from the prompt that was
        # actually sent and the output that actually came back, so the display is a
        # recording of this run rather than a reconstruction of it.
        "trace": _trace(first, runs[0]),
        # Precision, not accuracy: how much the call varies across real cells.
        "spread": [
            {
                "cell_id": r.cell_id,
                "seconds": round(r.seconds, 2),
                "n_up": r.n_up,
                "n_down": r.n_down,
                "top": r.model_called_changes(10),
            }
            for r in runs
        ],
    }

    out = Path(args.out or f"demo/runs/{args.example}.json")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(payload, indent=2))
    # Also write a JS form so the workbench works from file:// with no web server —
    # fetch() of a local JSON file is blocked there, a script tag is not.
    #
    # Keyed by dataset rather than written to one shared file: the workbench offers more
    # than one cell line, and a single `latest.js` meant the second run silently replaced
    # the first, so the interface showed one cell line's data under another's heading.
    js = out.parent / (out.stem + ".js")
    js.write_text(
        "window.CELLGEMMA_RUNS = window.CELLGEMMA_RUNS || {};\n"
        f"window.CELLGEMMA_RUNS[{json.dumps(dataset)}] = "
        + json.dumps(payload, indent=2)
        + ";\n"
    )
    print(f"\nwrote {out}  ({out.stat().st_size / 1024:.0f} KB)")
    print(f"wrote {js} (so the workbench opens without a server)")
    print(f"median {payload['timing']['median_seconds']}s per cell on {machine()['chip']}")


if __name__ == "__main__":
    main()
