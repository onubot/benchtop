# The adapter contract

An adapter teaches Benchtop to run one model. The shell knows nothing about biology;
everything domain-specific lives here.

An adapter must supply five things. The fifth is the one most projects omit, and it is
not optional here.

## 1. Identity and provenance

Where the model came from, under what terms, and what it is.

```python
IDENTITY = ModelIdentity(
    id="google/cellgemma-e4b",          # canonical source, usually a HF repo
    name="CellGemma",
    version="e4b",
    licence="Apache-2.0",
    released="2026-12-01",
    publisher="Google DeepMind",
    # Reproduced verbatim from the model's own documentation. Not paraphrased.
    use_restrictions=[
        'must not be used for clinical diagnosis, patient care, or medical '
        'decision-making',
    ],
    peer_reviewed=False,   # state it plainly; the UI shows this
    citation="DeepMind, CellGemma technical report, 2026. Self-published; no DOI.",
)
```

`use_restrictions` are reproduced word for word from the model's own documentation.
Summarising them is a review failure: a paraphrase is how a restriction quietly
loosens.

## 2. Inputs

What the user chooses, and what is actually available — not what the model
theoretically supports.

```python
INPUTS = [
    Choice(
        id="cell_line",
        label="Cell line",
        options=[...],
        # Say why the list is short. Users assume missing options are an oversight.
        note="Only lines with control cells published alongside the model. "
             "Others require data you supply yourself.",
    ),
    ...
]
```

## 3. Run

Takes the resolved inputs, returns results. Must be deterministic given the same inputs
and seed, or must declare that it is not.

```python
def run(inputs: dict, backend: Backend) -> Result: ...
```

Follow the model's documented invocation exactly. If the model card specifies a prompt
template, use it verbatim — several models degrade silently when the template changes,
and a silent degradation is worse than a crash because it still returns plausible
numbers.

## 4. Result semantics

What each number means, and which view should render it.

Separate **what the model produced** from **what was derived around it**. In the
`cellgemma` adapter the returned fold-change includes a dataset-wide average shift as
well as the model's own prediction; charting the combined figure as a finding would
credit the model with changes it did not predict. The adapter marks the model's own
output explicitly and the shell renders that by default.

If you cannot articulate this separation for your model, you do not yet understand its
output well enough to ship the adapter.

## 5. Documented limitations — required

An adapter without this section will not be merged.

```python
LIMITATIONS = [
    Limitation(
        claim="Does not reliably identify which genes respond",
        evidence="ROC-AUC normalised recovery 0.093 — near chance, and below "
                 "scGPT (0.408), Tx1-3B (0.400) and a plain MLP (0.311)",
        source="CellGemma technical report, benchmark table",
        severity="severe",      # shown prominently, not in a footnote
    ),
    Limitation(
        claim="Training data is not population-representative",
        evidence='Public atlases are "disproportionately concentrated in '
                 'immortalized cancer cell lines and specific populations"',
        source="CellGemma technical report, verbatim",
        severity="severe",
    ),
]
```

Rules:

- **Evidence is required.** "May be inaccurate" is not a limitation; a number with a
  source is.
- **Search for criticism before writing this.** Read the benchmark tables, including
  the metrics the model loses on. Check whether a trivial baseline matches it — for
  CellGemma, a non-neural lookup table reaches 42.9% against its 50.5% on the same
  settings, and a reviewer will find that even if you do not.
- **Quantization is a limitation.** If the adapter ships quantized weights, record what
  the publisher says about that quantization's accuracy. Google states 4-bit CellGemma
  "is intended for lightweight demos — its accuracy has not been formally benchmarked",
  so the adapter defaults to 8-bit and the UI carries the caveat when 4-bit is selected.

## Published performance

Where the publisher reports benchmark figures, include them with the baseline they were
measured against. A number without its baseline is marketing.

```python
BENCHMARKS = [
    Benchmark(setting="A549 lung · compound unseen in training",
              metric="Pearson Δ on differentially expressed genes",
              value=0.56, baseline=0.26, baseline_name="mean-shift"),
    ...
]
```

## What the shell guarantees in return

- Nothing renders without provenance. A figure your adapter does not source will not
  reach the screen.
- Limitations appear beside results, not behind a link.
- Runs are recorded with their full configuration, so a result can be reproduced or
  disputed.
- No network call is made on the user's behalf.

## Checklist before opening a pull request

- [ ] Model runs locally, end to end, on a clean checkout
- [ ] Invocation matches the model's documented procedure exactly
- [ ] `use_restrictions` reproduced verbatim from source
- [ ] At least one limitation with numeric evidence and a citation
- [ ] Benchmarks include their baselines
- [ ] Model's own output separated from derived values
- [ ] No patient data, and no real personal data, anywhere — including fixtures
- [ ] No placeholder or illustrative numbers in code, tests or screenshots

---

**Deferred 2026-12-02.** Written before there was a second model to generalise from,
which is designing a plugin API with one plugin. Kept because the *requirements* in it
are sound — verbatim use-restrictions, evidence-backed limitations, separating model
output from derived values. Revisit when a second model is actually being added, and
let the interface follow from both rather than from one.
