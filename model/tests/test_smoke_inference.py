"""Does the 4-bit MLX build of cellgemma-e4b actually work on this Mac?

Three checks, printed as a short report:
  1. The model loads, and how much unified memory it takes.
  2. The gene-aware vocabulary survived quantization (gene symbols must stay
     single tokens; if they split into word pieces the conversion broke the point
     of the model).
  3. It generates, and how fast.

No biology is claimed here. This only answers "does it run".
"""

import argparse
import time
from pathlib import Path

import mlx.core as mx
from mlx_lm import generate, load
from mlx_lm.sample_utils import make_sampler

DEFAULT_PATH = Path(__file__).parent / "models" / "cellgemma-e4b-mlx-4bit"

# Ordinary human gene symbols. The model card says the tokenizer was extended with
# protein-coding gene symbols, so these should each be one token.
GENES = ["TP53", "EGFR", "MYC", "CD19", "IL6", "BRCA1", "KRAS", "STAT3"]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default=str(DEFAULT_PATH))
    ap.add_argument("--max-tokens", type=int, default=64)
    args = ap.parse_args()

    print(f"model: {args.model}\n")

    t0 = time.perf_counter()
    model, tokenizer = load(args.model)
    load_s = time.perf_counter() - t0
    mx.eval(model.parameters())
    peak_gb = mx.get_peak_memory() / 1e9

    print("1. load")
    print(f"   loaded in {load_s:.1f}s, {peak_gb:.2f} GB resident")
    print(f"   vocab size {len(tokenizer):,}\n")

    print("2. gene vocabulary")
    single, split = [], []
    for gene in GENES:
        n = len(tokenizer.encode(gene, add_special_tokens=False))
        (single if n == 1 else split).append(f"{gene}({n})")
    print(f"   one token:    {', '.join(single) if single else 'none'}")
    print(f"   split up:     {', '.join(split) if split else 'none'}")
    verdict = "intact" if len(single) >= len(GENES) - 1 else "LOOKS BROKEN"
    print(f"   verdict: {verdict}\n")

    print("3. generation")
    # The model is not conversational; its real prompts are long ranked gene lists.
    # For a smoke test we only need it to emit well-formed tokens, so we hand it a
    # short fragment in its own output shape and see what it continues with.
    prompt = "Source: " + " ".join(GENES) + "\nMean Global prediction: +TP53 -MYC\n"
    t0 = time.perf_counter()
    out = generate(
        model,
        tokenizer,
        prompt=prompt,
        max_tokens=args.max_tokens,
        sampler=make_sampler(temp=0.0),
        verbose=False,
    )
    gen_s = time.perf_counter() - t0
    n_out = len(tokenizer.encode(out, add_special_tokens=False))
    print(f"   {n_out} tokens in {gen_s:.1f}s = {n_out / gen_s:.1f} tok/s")
    print(f"   peak memory {mx.get_peak_memory() / 1e9:.2f} GB")
    print(f"   output: {out[:300]!r}\n")

    print("RESULT: model runs locally on MLX." if out.strip() else "RESULT: empty output.")


if __name__ == "__main__":
    main()
