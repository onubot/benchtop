# Decisions

These are **defaults, not rules**. Each one says what it is, why we chose it, and what
evidence would change it. If you have that evidence, open an issue — a decision
overturned by a contributor who knows more than us is the project working, not failing.

Decisions are dated. Old ones are superseded in place rather than deleted, so the
reasoning stays readable.

---

### D1 · One model done well, before any plugin interface
**2026-12-02**

Benchtop supports CellGemma and nothing else for now.

**Why.** We wrote an adapter contract before having a second model and it was guesswork
— a plugin API designed around a single plugin encodes that plugin's accidents as
architecture. The draft is kept at `docs/future/` for when there is something to
generalise from.

**What would change our mind.** Someone actually wanting to add a second model. The
interface should be extracted from two working adapters, by the person adding the
second one.

---

### D2 · Tauri, not GPUI
**2026-12-02**

Desktop app with a Rust backend and an HTML/CSS/JS frontend.

**Why.** The alternative, GPUI, is pre-1.0 by its own documentation, with frequent
breaking changes and no single canonical distribution — the ecosystem has split into
`gpui-box`, `xgpui`, `open-gpui` and `gpui-kit`, which cannot be mixed. For a project
whose purpose is outside contribution, that narrows contributors to Rust developers
willing to track an unstable UI framework, and discards a working interface.

**What would change our mind.** A stable GPUI 1.0 with a clear third-party story, plus
a concrete thing we cannot build in a webview. Not before both.

---

### D3 · ~~Python sidecar for inference~~ — **superseded by D3a**
**2026-12-02, superseded the same day**

Inference runs in a Python process that the app supervises. The calling code does not
know that.

**Why.** It is what already works, and MLX measured highest throughput among Apple
silicon runtimes in the one independent benchmark we found (arXiv 2511.05502). The usual
objection is bundle size, and most of that was PyTorch — 589 MB used for a
2,619-parameter MLP. We ported that to numpy and verified it matches to 6×10⁻⁷, so it
is gone.

**What would change our mind.** Evidence that a Rust runtime matches MLX throughput on
Apple silicon, or a packaging problem we cannot solve. No head-to-head comparison of
`candle` / `mistral.rs` / `mlx-rs` exists as of writing — if you produce one, that is a
genuinely valuable contribution.

---

### D3a · ~~Swift sidecar for inference~~ — **reverted, superseded by D3b**
**2026-12-02, reverted the same day**

Inference runs in a Swift process built on MLX Swift, supervised by the application.
Python remains the reference implementation and the research path.

**Why.** MLX has official Swift bindings. A Swift sidecar is a native binary: no
interpreter to bundle, a far smaller installer, and a clean process boundary for Tauri to
manage. For a desktop application distributed to people who should not have to think
about Python environments, that is the right shape.

**The cost, stated plainly because it is real.** This makes the cross-platform port
harder, and that port is the contribution we most want. With a Python sidecar, a
contributor adding Linux support swaps the inference backend and keeps everything around
it. With a Swift sidecar they must write a second sidecar in another language, and
reimplement the prompt construction, the decoder and the result format along the way. We
have traded a backend swap for a rewrite.

**How we intend to limit that cost.** Keep the model-specific logic — prompt
construction, the decoder, the result schema — in a thin layer with one specification and
two implementations, so a third host reimplements inference only. If that layer drifts
between Swift and Python, this decision has failed and should be reversed.

**What would change our mind.** The Swift and Python paths producing different numbers,
or the Swift implementation stalling while the Python one moves. Both are measurable: the
decoder equivalence test already in CI is the template — any second implementation must
pass the same check against the same inputs.

**Why it was reverted, hours later.** Scoping it properly
([`docs/swift-port-scope.md`](docs/swift-port-scope.md)) found the architecture already
implemented in `mlx-swift-lm`, which cut the estimate from a quarter to about two weeks.
That made Swift affordable. It did not make it urgent — and two weeks spent before a
single person outside this machine has installed anything is optimising a problem we do
not yet have.

---

### D3b · Python sidecar now; Swift is a known upgrade with named triggers
**2026-12-02**

Inference runs in Python, supervised by the application. The Swift port stays scoped and
unstarted.

**Why.** It works today, with no port work and no tokenizer risk. The costs are real and
accepted: a bundled Python runtime puts the installer somewhere around 350–450 MB, and
signing and notarising Python's native extensions on macOS is recurring unpleasantness
rather than a one-time cost.

Those are the right costs to carry during a phase where the people using this are its
authors.

**What would trigger the switch — any one of these:**
- Someone reports the installer size as a reason not to install it.
- Code signing or notarisation breaks a release, twice.
- A researcher cannot get it running because of the Python environment.
- We commit to shipping a desktop application on a schedule.

**What makes the switch cheap when it comes.** The scope document records the finding
that matters: `mlx-swift-lm` already implements this architecture, tested and MIT
licensed, registered under the exact model type our config declares. That will still be
true later. The one real risk — reproducing the gene-symbol tokenizer exactly — is one
day's work to test, and nothing else should start until it passes.

**Coupled decision, not to be made separately.** If we do go Swift, reconsider Tauri at
the same time. Rust plus Swift plus JavaScript is three languages for an Apple-only
application; a native SwiftUI app would be one, at the cost of the HTML workbench and the
cross-platform path for the interface. Those two choices belong in the same conversation.

---

### D4 · Apple silicon first
**2026-12-02**

v1 targets Apple silicon. Not a statement that other platforms do not matter.

**Why.** MLX is Apple-only, so cross-platform means a second inference backend — real
work, not a flag. Doing it badly on three platforms is worse than doing it well on one.

**What would change our mind.** A contributor who wants Linux or Windows and will own
that backend. This is the single most useful thing an outside contributor could take
on, and we will help.

---

### D5 · ~~Two operating surfaces, one object~~ — **superseded by D5a**
**2026-12-02, superseded the same day**

Proposed a low-density surface for describing work and a dense one for interrogating
results, on the reasoning that weekly and daily users want opposite densities.

**Why it was wrong.** Controlled studies of scaffolded interfaces inside Blender found
that users "can get stuck in the beginner mode if the two modes are too different," and
that simplified environments cause users to "plateau" or to face a context switch
"negating prior learning." The split would have left the weekly user learning nothing
transferable and finding the dense surface alien when they finally needed it.

Kept visible rather than deleted: the reasoning was plausible and the correction is the
useful part.

---

### D5a · One interface in which explanation recedes
**2026-12-02**

A single interface. What changes between a first visit and a hundredth is how much is
explained — never where things are or what they are called.

**Why.** The same studies found scaffolding "significantly reduced perceived task load,
improved task performance… and increased domain concept learning" — and that **experts
preferred the scaffolded interface too**, calling it "clean, not overwhelming" and
"task-centered." There is no novice-versus-expert trade here to pay.

**What would change our mind.** Watching real users fail. If the explanation layer
measurably slows an experienced operator, it should become dismissible — but
dismissible is still one interface, not two.

---

### D6 · A figure without a source does not render
**2026-12-02**

Every number carries its origin — model, quantization, input, run, or citation. No
placeholder or illustrative data anywhere, including screenshots and demos.

**Why.** The first result view we designed would have presented the model as
identifying *which* genes respond to a compound. Its own published benchmarks put that
near chance; what it does well is estimate *how far* they move. The chart was
persuasive and wrong. In a tool aimed at clinical and research users, that failure has
to be structurally hard, not a matter of care.

**What would change our mind.** Nothing we can currently foresee. This is the closest
thing here to a rule, and if it is costing contributors we would rather hear the
specific case than relax it in general.

---

## Non-goals

More is not better. These are things Benchtop deliberately does not do, so contributors
can self-select and we can decline kindly.

- **Not a clinical tool.** No diagnosis, no patient data, no decision support. This is
  not a scope choice we will revisit.
- **Not a model zoo.** Breadth of model support is not the measure of success; whether
  a researcher can trust and defend a result is.
- **Not a cloud service.** No hosted version, no accounts, no telemetry. Local is the
  product.
- **Not a replacement for laboratory work.** It decides what is worth the bench.
- **Not a notebook or a programming environment.** Those exist and are good. This is
  for people who do not want one.

## How decisions get made

For now, Onubot maintains the project and makes the call where there is disagreement —
stated plainly because unclear governance wastes contributors' time. That is a
reflection of the project's age, not a permanent arrangement, and we would like it to
change as people take ownership of areas.

What we would rather receive than agreement: evidence that a default above is wrong.
