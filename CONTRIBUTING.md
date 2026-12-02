# Contributing

Most of what would help this project is not code. That is not politeness — the hard part
here is knowing what to ask a model and whether its answer means anything, and the people
who know that are usually not the people who write software.

## If you work in research or medicine

**You do not need a GitHub account to be useful, but it is the easiest way to reach us.**
Open an issue for any of the following, and none of them require you to read the code.

**"This screen implies more than the model can support."** The most valuable report we
can receive. If something here suggests a certainty the underlying model does not have,
that is a bug and we will treat it as one.

**"Here is the question I would actually ask it."** The current example exists because
the model's authors documented it, not because anyone needed that answer. Knowing what
you would genuinely want predicted changes what we build.

**"Here is what would make it usable in my lab."** Which file formats it must read and
write. What hardware you actually have. What it needs to sit alongside. What would have
to be true before you would trust an answer from it.

**"This is wrong."** About the biology, the interpretation, the vocabulary, the citation.
Please say so plainly. We would rather be corrected than polite.

## If you write software

Read [`ARCHITECTURE.md`](ARCHITECTURE.md) for the stack and
[`DECISIONS.md`](DECISIONS.md) for the defaults — each one records what evidence would
change our mind, and several have already been reversed. If you have that evidence, the
decision should change.

**The highest-value task available** is a second inference backend so this runs off
Apple silicon. MLX is Apple-only, so cross-platform support is real work rather than a
flag. We will help.

### Getting set up

```bash
git clone https://github.com/onubot/benchtop
cd benchtop/model
uv sync --extra dev
uv run pytest
```

The workbench has **no build step**. Open `workbench/index.html` in a browser and edit
it. This is deliberate: a toolchain between a curious researcher and their first change
costs more than it saves. Plain HTML, CSS and JavaScript, no framework.

### What continuous integration runs

Linting, and a test proving the numpy decoder matches the original PyTorch
implementation. It cannot run full inference — that needs 15.6 GB of model weights, which
does not belong on a CI runner. Run the real thing locally; the README has the commands.

## House rules

**A figure with no source does not render.** Every number carries its origin — model,
settings, input, run, or citation. No placeholder or illustrative data anywhere,
including in screenshots and demos. A pull request that adds an unsourced number will be
asked to remove it.

**Limitations ship beside capabilities.** If you add a model, you must document what it
is published to be *bad* at, with evidence, and the interface must show that next to its
results. Not in a footnote.

**Disclosure is not mitigation.** A warning banner is documentation. If a limitation is
serious enough to mislead someone, the fix is structural — change what the interface
shows, or do not ship that path.

**No patient data. No real personal data.** Not in code, issues, fixtures or test files.
Not ever, not anonymised, not "just for testing".

**Reproduce the model's own words.** Licence restrictions and documented limitations are
quoted verbatim, never summarised. A paraphrase is how a restriction quietly loosens.

## Conduct

Be straightforward and assume competence. People here come from medicine, research and
software, and none of them should have to pretend to know the others' field. Asking an
obvious question is fine. Answering one dismissively is not.

## Licence

By contributing you agree your work is licensed under Apache-2.0.
