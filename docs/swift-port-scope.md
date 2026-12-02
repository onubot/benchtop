# Scoping the Swift sidecar

Written 2026-12-02, before any Swift is committed, so the estimate can be judged against
what actually happens.

## The finding that sets the size

**The model architecture is already implemented in Swift.** `ml-explore/mlx-swift-lm`
contains `Libraries/MLXLLM/Models/Gemma4Text.swift` (41 KB) with its own test suite, and
registers it in `LLMModelFactory` under the model type `gemma4_text` — which is exactly
what `google/cellgemma-e4b`'s `config.json` declares.

This is the difference between two completely different projects:

| | If the architecture were missing | What we actually face |
|---|---|---|
| Work | Port a transformer architecture to Swift and prove it numerically | Wire up an existing, tested one |
| Risk | High — silent numerical divergence | Low — the architecture is Apple's own and tested |
| Scale | A quarter | Weeks |

Package facts, checked today: MIT licensed, 884 stars, created October 2025, last pushed
**today**. Platforms macOS 14+, iOS 17+. Depends only on `mlx-swift`. Actively moving,
which is both reassuring and a pinning obligation.

## What actually has to be built

Five pieces, in dependency order. Only the first is uncertain.

### 1 · Tokenizer with the extended vocabulary — the real risk

CellGemma is not a stock Gemma. It **extends the tokenizer with human gene symbols**, so
`TP53` is one token rather than word pieces. The whole model depends on that.

The Swift side must load the model's own `tokenizer.json` and reproduce this exactly,
including the `<bos><|turn>user\n…<turn|>\n<|turn>model\n` turn format with special
tokens **not** added automatically.

**Verify before writing anything else:** tokenize the same 200 gene symbols in Python and
Swift and compare token IDs. If they differ, stop — nothing downstream can be correct.
This is a day of work and it determines whether the rest is worth starting.

### 2 · Prompt construction — mechanical, but exactness matters

The preamble is fixed text; the model card warns that changing the template degrades
predictions. Section order, the `Source:` and `Mean Global prediction:` labels, and the
top-1,000 gene ranking all have to match byte for byte.

The mean-shift baseline is **arithmetic, not a model call**: `max(0, control +
mean_delta_global)`, ranked. Straightforward in Swift; easy to get subtly wrong.

### 3 · Generation — mostly configuration

Load the converted MLX weights, run with the card's sampling settings (temperature 0.7),
stop on the turn-end token. The heavy lifting is `mlx-swift-lm`'s.

One open item: the factory's affordance for loading from a **local directory** rather
than fetching from Hugging Face was not obvious from the source. We have converted
weights on disk and need that path. Worth confirming in an hour of reading before
committing to the design.

### 4 · The decoder — small, and already specified

A 13→32→32→32→1 MLP with batch normalisation, 2,619 parameters, loaded from
`safetensors`. We already reimplemented it once, from PyTorch to numpy, and verified
agreement to 6×10⁻⁷. Doing it a second time in Swift is the same exercise against the
same reference.

In eval mode batch norm is a fixed affine map, which is why both ports are exact rather
than approximate. The piecewise output activation needs care; everything else is matrix
multiply and ReLU.

### 5 · The sidecar protocol — newline-delimited JSON over stdin/stdout

One request object in, one result object out, progress lines between. No HTTP, no port,
no sockets: the supervising process owns the lifetime, and cancellation is closing the
pipe. This is also what makes the equivalence test in §6 trivial — the same request runs
against either implementation.

## What keeps the two implementations honest

Per decision D3a, Python stays the reference. The protection against drift is one
specification with two implementations, and a test that proves they agree:

- **A frozen prompt fixture.** Given cell *n* and a named perturbation, both must emit a
  byte-identical prompt. Catches tokenizer and template drift immediately.
- **A decoder equivalence test**, the same shape as the one already in CI: same features,
  same weights, agreement to 1×10⁻⁵.
- **An end-to-end comparison at fixed temperature zero.** Sampling makes exact output
  comparison meaningless at 0.7, so pin it to greedy for the test only.

If these cannot be kept green, D3a has failed and should be reversed. That is written
into the decision.

## Estimate

Assuming one person who writes Swift, and that step 1 passes:

| | |
|---|---|
| Tokenizer parity, proven | 1 day |
| Prompt construction + fixture test | 1–2 days |
| Generation wired to local weights | 2–3 days |
| Decoder port + equivalence test | 1–2 days |
| Sidecar protocol, cancellation, progress | 2–3 days |
| CI, packaging, pinning | 2 days |
| **Total** | **~2 weeks** |

Add a week if the local-weights path needs work, and treat the whole thing as unscoped
if tokenizer parity fails.

## What this does not include

The Tauri application itself. That is separate work, and the sidecar should be finished
and testable from a terminal before anything wraps it.

## The thing to check first

Tokenizer parity on gene symbols. It is one day, it is the only genuine unknown, and
every other estimate here is void if it fails. Nothing else should start until it passes.
