# Benchtop

**Run open biological models on your own computer. See where every number came from.**

A free, open instrument from [Onubot](https://github.com/onubot). Not a medical device,
and nothing it produces is medical advice or a basis for clinical decisions.

---

## What it does

You give it a cell type and a treatment — a drug, or a genetic change. It predicts how
strongly that cell's most responsive genes would shift, and shows you the result with its
sources attached.

The prediction runs **on your machine**. No account, no upload, no subscription, and
nothing you put in leaves the building.

Today it runs one model, [CellGemma](https://huggingface.co/google/cellgemma-e4b),
released by Google DeepMind in December 2026 under an open licence.

## Where this is in its life

**Early, and currently used mainly by the people building it.** The repository is public
from the start because the reasoning is worth reading and because being wrong in the open
is the point — not because this is finished or because we are seeking users yet.

What that means in practice: issues are welcome and will be read, but there is no support
commitment and no release schedule. Interfaces will change without ceremony. When it is
good enough to recommend to a researcher with a straight face, we will say so plainly and
start telling people about it.

## Who this is for

**If you are a researcher or clinician** — this is a tool you can use without writing
code, and without a computational biologist on hand. It is early, and we would rather
hear that it is wrong than hear nothing.

**If you are a software engineer** — the interesting problems here are reproducibility,
local inference, and making a capable model usable by someone who is not a programmer.
No biology background required. See [`ARCHITECTURE.md`](ARCHITECTURE.md).

## What it will and will not tell you

We are specific about this because the model's own published results are specific
about it.

**It can** estimate how far a cell's responsive genes move under a treatment — roughly
doubling the correlation you would get by assuming an average response. It can narrow a
long list of candidates before anyone spends bench time.

**It cannot** reliably tell you *which* genes will respond. On the developers' own
benchmarks that result is close to chance. Read the magnitude of the shift, not the
membership of the list.

**It must not** be used for diagnosis, patient care, or any medical decision. The
model's own licence forbids it.

The full list, with citations, is in the Limits tab of the workbench itself — not
buried in documentation.

## Try it without installing anything

Open [`workbench/index.html`](workbench/index.html) in a browser. It opens with a real
recorded run — 8 lung cancer cells, a real drug, produced on an ordinary laptop — so you
can see what the tool does before deciding whether to install it.

## Run it yourself

Requires an Apple silicon Mac (M1 or later) with 16 GB of memory or more. Other
platforms are [planned, not ready](DECISIONS.md) — and this is the single most useful
thing an outside contributor could take on.

```bash
git clone https://github.com/onubot/benchtop
cd benchtop/model
uv sync                                    # installs dependencies

# One-time: fetch the model (15.6 GB) and convert it for Apple silicon
uv run hf download google/cellgemma-e4b
uv run mlx_lm.convert --hf-path google/cellgemma-e4b \
    --mlx-path models/cellgemma-8bit -q --q-bits 8

# Run a prediction across 8 real cells
uv run python -m benchtop.run --model models/cellgemma-8bit --cells 8
```

That writes a result file the workbench reads. On an M4 Pro, each cell takes about 35
seconds.

[`uv`](https://docs.astral.sh/uv/) is the Python tool this project uses; install it with
`curl -LsSf https://astral.sh/uv/install.sh | sh`.

## How it is laid out

| Folder | What is in it |
|---|---|
| `workbench/` | The application you open and use |
| `model/` | The code that runs the model and turns its output into numbers |
| `examples/` | Real recorded runs, so results can be inspected without running anything |
| `docs/` | Why the thing is built the way it is |

## The principle this project is built on

**A figure with no source does not appear on screen.** Every number carries where it came
from — which model, which settings, which input, which run, or which published paper. No
placeholder data anywhere, including in screenshots.

This exists because of a mistake we made. The first results view we designed presented
the model as identifying *which* genes respond to a drug. Its own published benchmarks
put that near chance; what it actually does well is estimate *how far* they move. The
chart was clear, attractive and wrong — and only reading the benchmark table caught it.

In a tool aimed at researchers and clinicians, that failure has to be structurally hard,
not a matter of care.

## Helping

You do not have to write code to help, and the most valuable contributions probably are
not code.

- **Tell us where it overstates.** If a screen implies more than the model supports, that
  is a bug. Open an issue.
- **Tell us the question you would actually ask it.** The current example was chosen
  because the model's authors documented it, not because anyone needed that answer.
- **Tell us what would make it usable in your lab** — the file formats it must read and
  write, the hardware you have, what it needs to sit alongside.
- **Port it off Apple silicon**, if you write code and want the highest-impact task.

[`CONTRIBUTING.md`](CONTRIBUTING.md) has the detail. Decisions are recorded in
[`DECISIONS.md`](DECISIONS.md), each with what evidence would change our mind — including
several we have already reversed.

## Licence

Apache-2.0. Copyright AnchorBlock.

The models have their own licences and their own restrictions, which are reproduced in
the workbench word for word rather than summarised.
