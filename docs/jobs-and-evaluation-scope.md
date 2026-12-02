# Scoping: jobs, evaluation, and showing the work

Written 2026-12-02. Scope only — nothing here is built.

The workbench today replays one recorded prediction. It needs to run several kinds of
work — a prediction, a batch, an evaluation against a public benchmark — and show what
is happening while it happens. Same interface, same plain JavaScript, no framework.

## The constraint that shapes the whole design

**A static HTML file cannot see a running process.** Today the workbench loads a file
that a finished run wrote. That is why it *replays* rather than *shows*. Nothing in the
page can start work, watch it, or stop it.

So "the UI shows what is happening" requires one new thing: **a small local server**.
Python, standard library, under 150 lines. It serves the workbench and exposes job state
as JSON. The page polls it with `fetch`. No framework, no build step, no change to how
the interface is written.

This is also the right shape for later: when this becomes a desktop application, the
server becomes the sidecar and the page is unchanged.

**The static mode stays.** Opening `workbench/index.html` with no server still works and
still replays recorded runs. That is how the demo is filmed and how someone evaluates the
tool before installing anything. The server adds live work; it does not replace the file.

## One idea: the job

Everything the tool does becomes a **job** — the same object, three kinds:

| Kind | What it does | Rough cost |
|---|---|---|
| `predict` | One cell, one perturbation | ~35 s |
| `batch` | Many cells or many perturbations, ranked | minutes to hours |
| `evaluate` | Predict a held-out set, score it against measurements | hours |

A job has: an id, a kind, its configuration, a state (`queued`, `running`, `done`,
`failed`, `cancelled`), per-item progress, results that land as they complete, and a
provenance block. One schema, written to `runs/<id>.json` as it goes.

Three consequences worth stating, each from the interface research in
[`design.md`](design.md):

- **Results land as they finish**, not at the end. An hour-long job is readable after
  ten minutes.
- **Partial failure is recoverable.** 400 items where 7 fail is not a lost job; the
  failures are a state, and the job resumes without recomputing what worked.
- **Cancel is always live**, and the cost is quoted before the user commits: "820
  predictions, about 8 hours."

Evaluation is not a special feature. It is a batch whose results happen to be compared
against measured values.

## What changes in the interface

Little, deliberately. The layout research says things must not move.

**The rail** gains a third group: what kind of job, alongside the existing cell line and
perturbation. Choosing `evaluate` swaps the perturbation picker for a dataset picker.
Same place, same shape.

**A jobs strip** above the canvas: the running job with its progress, and recent ones.
Clicking one loads it. This is the only genuinely new region, and it sits in the gap
between the tab strip and the content rather than displacing anything.

**The status bar** already carries model, device and latency. It gains job state and
items completed. It is the right home — persistent, glanceable, already there.

**The Run tab** becomes the job view. The step trace it shows now is what a `predict`
job looks like; a `batch` shows the funnel — stage and survivor count, per the research —
and a ranked table.

**The Benchmark tab** is where this pays off. It currently shows published figures we
cite. It gains a second section: **our own measured scores**, from an `evaluate` job,
beside the published ones. The same tab answers "what do they claim" and "what did we
measure", which is the comparison that matters.

**A results table.** The research was unambiguous that the table is the primary surface
in this category, and we do not have one. A batch produces rows; selection is linked to
the detail view; the inspector follows selection without destroying it.

## Evaluation specifically

Arc Institute publishes everything needed, MIT licensed:

- **`cell-eval`** — the evaluation suite, installed with `uv`, run from the command line.
  Takes a predicted `.h5ad` and a real one. Has a `prep` command for the challenge format.
- **The data** — `gs://arc-institute-virtual-cell-atlas/`, openly readable.
- **Published leaderboard scores** from the 2025 Virtual Cell Challenge, so our number
  has company.

An `evaluate` job: pull the evaluation slice, predict each held-out perturbation, write
an `.h5ad`, shell out to `cell-eval`, parse DES, PDS and MAE, store them with the job.

**Scale is the problem, and the honest answer is to say so.** The full challenge bucket
is 5.3 TiB and the full evaluation is not something to run on a laptop. So the job takes
a **subset size**, the interface states plainly that it is a subset, and the score is
labelled as computed on *n* perturbations rather than presented as the benchmark result.
A subset score honestly labelled is useful. A subset score presented as the full one is
the exact failure this project exists to avoid.

## Phases

**1 · The job model, offline.** One schema, three kinds, written incrementally to disk.
The existing prediction becomes a `predict` job. The static workbench reads the new shape.
Nothing visible changes. *~2 days.*

**2 · The local server and the jobs strip.** Serve the workbench, expose job state, poll
it, show progress, make cancel work. The page gains its first live behaviour. *~3 days.*

**3 · Batch and the results table.** Many perturbations, ranked, selectable, linked to
detail. Partial failure and resume. The funnel progress display. *~4 days.*

**4 · Evaluation.** `cell-eval` wired in as a job kind, subset-aware, scores shown
beside the published ones. *~3 days.*

Roughly two and a half weeks, and each phase leaves the tool working.

## What we are deliberately not doing

- No framework. The page stays plain HTML, CSS and JavaScript.
- No build step.
- No change to the slides, which are finished.
- No hosted service, no accounts, no telemetry. The server listens on localhost only.
- No full-scale evaluation on a laptop, and no pretending a subset is the full run.

## The first question to settle

Whether the local server is acceptable at all, since it is the one architectural
addition. Everything else is reorganisation of code that exists. If it is not, the
alternative is that the page watches a file for changes — simpler, but it can only show
what has finished, never what is running, and "cancel" becomes impossible.
