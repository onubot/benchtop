# Interface design: how we think about it

This is the reasoning, not a style guide. If you are adding a screen and wondering
where something goes, read this and then argue with it. Everything here is a default
with an argument attached — the argument is the useful part, because when it stops
applying the default should change.

Each item is marked **[sourced]** where evidence backs it, **[convention]** where it is
documented practice without an evidence base, and **[reasoned]** where it is our own
judgement. Do not let the three blur together.

---

## The one-line version

**Copy professional tools' layout philosophy. Replace their interaction economy.**

The *spatial* commitments of Blender and its relatives — nothing moves, everything
visible, one inspector, persistent status — actively help an occasional user, because
stability is what lets someone return after three weeks and still find things. The
*interaction economy* — shortcut-first invocation, jargon as labels, no confirmations,
users assembling their own layout — is what assumes daily use. **[sourced]**

---

## 1. Who is at the keyboard

A researcher or clinician who may open this weekly or monthly, not daily. They have
memorised nothing. They will not discover a better path by exploring, because people
satisfice: Scarr et al. observe that office workers use applications "hundreds of hours
each year, yet there is tendency to resist" expert mechanisms. **[sourced]**

**Default: assume zero hunting.** If an operation is not visible, for this user it does
not exist.

Note what this does *not* say. It does not say simplify. The evidence below is that
density and visibility help this user, and hierarchy hurts them.

## 2. Everything visible beats everything organised

The best-evidenced item here. Scarr, Cockburn, Gutwin & Bunt (CHI 2012, Best Paper)
compared a flat, all-visible spatial map against menus and the Office Ribbon:
CommandMaps "needed significantly less time than both menus (34% faster) and Ribbons
(25% faster); furthermore, the error rate with CMs was one-tenth of the other
interfaces." **[sourced]**

Why hierarchy costs accuracy, from the same work: "people know the tab location of most
of their familiar commands, but for a sizeable subset (28%), they needed more than one
selection to find the command."

Blender's own stated reason matches: "The UI should enable you to view all relevant
options and tools at a glance, without the need for pushing or dragging windows
around." **[sourced]**

The density objection was tested directly: CommandMaps' authors asked whether showing
everything at once would impair visual search, and Study 3 found **novices were not
penalised**. A CHI 2014 follow-up on realistic tasks reports the advantage holds.
**[sourced]**

The mechanism, from Scarr et al. (CHI 2011): "spatial stability allows users to make
rapid decisions about items' locations rather than relying on comparatively slow visual
search." **[sourced]**

**Defaults:**
- Flatten. Prefer one visible surface over a tidy hierarchy.
- Nothing important behind hover or right-click. Hover may add detail, never reveal a
  control.
- **Never hide a control that is needed while working elsewhere.** Microsoft states the
  rule outright: "Don't hide such commands because doing so can cause the ribbon layout
  to change, making the ribbon presentation unstable." **[sourced]**
- **No adaptive or self-reorganising interface.** "Surfacing your frequent tools" is the
  specific thing this evidence forbids — it destroys the stability the speed depends on.
  **[sourced]**

## 3. Scaffolding, not a beginner mode

Two controlled studies built scaffolded interfaces inside Blender and tested them.
TaskLens (n=32): scaffolding "significantly reduced perceived task load, improved task
performance through embedded workflow guidance, and increased domain concept learning."
Its diagnosis of the stock interface is our problem exactly — tools "hidden in keyboard
shortcuts or right-clicks," and domain concepts "opaque to beginners with limited
explanation." **[sourced]**

**Experts preferred the scaffolded version too** — "clean, not overwhelming",
"task-centered", "it didn't feel like a tutorial." So this is not a novice-versus-expert
trade we have to pay. **[sourced]**

**But do not build a separate beginner mode.** The same authors: users "can get stuck in
the beginner mode if the two modes are too different"; simplified alternatives "embody a
simplicity-power tradeoff… Users may plateau in simplified environments or face a
context switch when transitioning to the professional suite, negating prior learning."
**[sourced]**

**Default: one interface, in which explanation recedes.** What changes between a first
visit and a hundredth is how much is explained — never where things are or what they
are called. Moving from describing work to interrogating a result should feel like
looking closer, not like opening a different program.

*(This supersedes an earlier two-surface proposal in this document. It was exactly the
failure mode above.)*

## 4. Replace these specific conventions

| Pro-tool pattern | Why it assumes daily use | What we do |
|---|---|---|
| Shortcuts, right-click menus, hover-revealed controls | Payback requires repetition | Every operation has a visible, labelled home. Shortcuts accelerate; never the only path |
| Jargon as the label | Experts own the vocabulary; a clinician may not | Label **plus** one line saying what it does *and* what the term means. This is where TaskLens's measured gain largely came from |
| No confirmation, rely on undo | Blender presumes cheap total undo | A 40-minute batch and an overwritten result file cannot be undone. Confirm those — **with no default action**, so Enter cannot dismiss them |
| Users assemble their own layout | Most never will | Ship presets. Customisation possible, never necessary |

## 5. Things do not move

**Defaults:**

- Panels docked in fixed places. No floating windows except where they demonstrably
  earn it. **[convention]**
- A panel's *contents* may follow selection; its *location* may not.
- **Resizing is cheap; reordering is not.** The construct is **spatial memory**, not
  "muscle memory" — and spatial memory is "only minimally disrupted by geometric
  transformations." So scaling or resizing a panel costs the operator little, while
  reordering, hiding or auto-adapting destroys expert speed. **[sourced]**

**Placement**, following Blender for consistency: sidebar right, toolbar left, display
options in the header, main data selectors in the **centre of the header**.
**[convention]**

We looked for evidence that right-side inspectors are better and there is **none** — no
study exists. The tell that it is not perceptually load-bearing: Apple writes
*leading* and *trailing* rather than left and right, so inspectors mirror in
right-to-left locales. Anyone citing F-pattern eye-tracking here is over-reading
research about web body text. Pick a side for consistency with the tools our users
already know, and do not justify it further.

**What *is* sourced is how an inspector should behave:** modeless, following selection,
**immediate commit** — "there is no need for OK, Cancel, and Apply buttons" (Microsoft),
"automatically updating its contents when the item changes" (Apple). Pair immediate
commit with undo. **[sourced]**

## 6. Keep the UI calm

Verbatim from Blender's best practices, which contains only two rules: **[sourced]**

> "Keep the UI calm. Avoid strong changes in colors, big jumps in layouts, or popping
> elements on simple interactions."

> "Inconsistencies should be well founded and documented. There are cases where
> consistency hurts usability more than it helps. Breaking can be an acceptable
> trade-off *if* there are good reasons to do so — but only then."

**This indicts our current run view.** It animates five steps with spinners and
expanding text, then pops a result section in underneath. That is good theatre for a
recorded demo and exactly what a daily operator would come to resent. Animated
sequencing belongs where someone is watching a process; the result view should settle.

## 7. Long-running work

Our single run is ~35 s. A batch is minutes to hours. Thresholds are Miller's, unchanged
since 1968: 0.1 s instantaneous, 1 s keeps flow of thought, **10 s is the limit for
keeping attention**. **[sourced]**

**Defaults:** **[sourced]**

- Over 10 s, show determinate progress. Below it, a percent bar "would violate the
  principle of display inertia" — use a busy state and a changing count instead.
- For a batch, report the honest unit: **item k of N, elapsed, and an ETA derived from
  the observed mean per item.** Per-item results land as they complete rather than at
  the end, which is Nielsen's "absolute amount of work done."
- **Cancel is always live.** Blender's rule for anything that blocks: it must be
  "clearly indicated and allow an immediate exit." This is the clause people skip.
- Nothing blocks the rest of the interface.
- Progress indicators help experts too, not only novices — Myers (CHI '85) found 86.1%
  of subjects liked them, and notes experts "should also benefit."

**Do not shape the progress curve.** Harrison et al. showed bar behaviour changes
perceived duration, and their own caveat applies to us: it is inappropriate "where
processes have known static completion conditions." In a scientific instrument, report
the truth about how long something took. **[sourced]**

**For batches, a funnel beats a bar.** Schrödinger documents a screening run as a
*docking funnel* — hierarchical filters where progress is **stage plus survivor count**,
not a percentage. And because per-stage cost is published (≈2 s per compound at the
coarsest stage, ≈10 s at the balanced one, ≈2 min at the most accurate), the user is
told what a stage will cost **before committing to it**. **[sourced]**

That is the honest substitute for a time estimate, and it is available to us: we know
our per-cell cost. Quote the cost of the work before the user starts it, then report
stage and survivors while it runs.

## 8. Persistent state

Blender's status bar shows scene statistics, duration, and system memory — described as
"an estimate of Blender's RAM consumption… a measurement against the hardware limit of
the machine." **[sourced]**

That clause is the useful one: **show a resource against a limit the operator can
actually hit.** Memory as a bare number is trivia; memory against this machine's
ceiling is actionable.

Visibility of system status is Nielsen's first heuristic. **[sourced]** The further
claim that persistent telemetry builds operator *trust* is plausible but we found no
published source for it — treat as **[reasoned]**.

**Default:** model and version, device, memory against the device's limit, and job
state, always on screen, so someone who looked away re-orients in one glance.

## 9. Density: dense, but spent on the right things

**No source gives a numeric density limit.** Tufte's "maximize data density… within
reason" and "clutter and confusion are failures of design, not attributes of
information" are about static statistical graphics; applying data-ink to application
chrome is analogy, not evidence. **[reasoned]**

The minimalist dogma is also weaker than usually claimed. Bateman et al. (CHI 2010)
compared embellished against plain charts: accuracy "was no worse," and **recall after
a two-to-three-week gap was significantly better**. That gap is precisely our weekly
user's interval. **[sourced]**

The counterweight is navigation cost, not ink: "if you divide the task into too many
steps, users get bogged down by excess navigation," and anything used in a
back-and-forth loop belongs on one screen. **[sourced]**

**Defaults:**
- Spend density on **labelled, grouped controls and live numbers** — not unlabelled
  icon grids.
- What survives density is grouping, alignment and emphasis, not whitespace.
- Motor floor: at least 5 pixels between non-touching controls, "otherwise, users may
  click on inactive space." **[sourced]**

## 10. Tabs are layouts, never input modes

Tesler's position is narrower than "modes are bad." His definition: a state that
persists over time, is not tied to a particular object, and **changes how input is
interpreted**. **[sourced]**

So **a tab that changes which panels are visible is not a mode. A tab that changes what
a key does is.** That resolves the tension with §2: our tab strip is defensible as
*layouts over one persistent session* — Data / Run / Inspect / Export — because
selection, loaded data and in-flight jobs survive the switch. Web-style page navigation
would not: it implies load, history and lost state. **[reasoned]**

**Conditions, all required:**
- Never a tab that changes what input means.
- Indicate the active tab with **at least two visual signals** — mode slips happen "when
  the user is not aware of the currently active mode." **[sourced]**
- **Allow pinning**, so switching layout does not yank away a reference view the
  operator was using. Houdini does this. **[convention]**
- Never hide in tab B a control needed while working in tab A. That is exactly the
  28%-misremembered, ten-times-the-errors case.

Worth noting as precedent: Blackmagic shipped Resolve's **Cut** page *in addition to*
Edit, because the full professional page was too heavy for fast work — an admission from
a mature professional tool that one density did not serve everyone. **[sourced]**

## 10b. Disclosure is not mitigation

The most consequential finding in our research, and it is regulatory. FDA, verbatim:

> "providing transparency about the existence of a significant clinical risk, including
> a significant risk related to performance in subpopulations of intended users, **alone
> may not be an adequate risk control**."

*(FDA draft guidance, January 2025 — advisory, not binding on us, since this is not a
regulated device. We follow it because the reasoning is right.)* **[sourced]**

**A banner is documentation, not mitigation.** If a limitation is serious, disclosing it
does not discharge the obligation — you gate the path, withhold the output, or do not
ship it.

**This indicts part of our own approach.** We have been treating honest disclosure as
the answer: a banner saying "read magnitude, not identity," a limitations panel, cited
quotes. By this standard that is the *beginning* of the work. The question for every
documented weakness becomes: what structural change makes the misreading hard, rather
than merely warned against?

For our known case — the model is near chance at identifying *which* genes respond — the
structural answers are things like making magnitude the dominant visual encoding,
refusing to present the gene list in a form that invites a membership claim, or
withholding the ranked list entirely in favour of the distribution. We have not decided
which. We have only written the warning, which we now know is the weakest available
response.

**Where and when to surface information**, from the FDA / Health Canada / MHRA
transparency principles (June 2024, advisory): **[sourced]**

> "**Where:** … This interface includes all elements of the device with which the user
> interacts (those the user sees, hears and touches)."

> "**When:** … It may be appropriate to provide targeted information, such as on-screen
> instructions or warnings: at a specific stage in the workflow (such as during
> high-risk steps), **upon specific triggers** (such as when certain input or output
> features are present)."

That last clause is the regulator-endorsed form of a contextual warning: raise it when
the *input or output* has the feature that makes it unreliable, not permanently in a
corner where it becomes wallpaper. A warning shown always is a warning seen never.

**Two sanctioned fallbacks when a model cannot express confidence:** **[sourced]**

- **N-best alternatives.** PAIR: "especially useful in low-confidence situations.
  Showing multiple options prompts the user to rely on their own judgement."
- **Withholding.** Apple: "set a confidence threshold below which you don't offer
  results."

**And one genuinely open problem.** Per-prediction *applicability domain* display —
telling a user that this particular input lies outside what the model was trained on —
is **not established in any field**. QSAR formalised the concept twenty years ago as
OECD validation principle 3, "a defined domain of applicability," and no tool's user
interface for it is documented anywhere. **[negative]**

That is an unsolved problem in a field far better resourced than us, so we should not
promise to solve it. It is, however, exactly the kind of thing an open project with
clinical partners could contribute.

## 11. Provenance is interface, not metadata

Every figure carries where it came from; a figure with no source does not render.

This exists because of a specific mistake. The first result view we designed presented
the model as identifying *which* genes respond to a compound. Its own published
benchmarks put that near chance; what it does well is estimate *how far* they move. The
chart was clear, attractive and wrong. **[sourced — the model's own benchmark]**

**Default: a model's documented weaknesses appear beside its outputs, not behind a
link.**

---

## What we could not establish

Stated so nobody repeats these as fact:

- **There is no controlled usability study of Blender, Resolve or Houdini as whole
  interfaces.** The widely repeated "professional tools are hard" rests on forum threads
  and an uncited survey. The two studies cited above test *scaffolding inside* Blender,
  not the paradigm itself. The evidence supports *scaffolding works*; it does not
  support *professional layout is wrong*.
- No evidence that right-side inspectors beat left. Convention only, and Apple's
  leading/trailing phrasing — which mirrors in right-to-left locales — suggests it is
  not perceptually load-bearing.
- No published source linking persistent telemetry to operator trust.
- **No numeric density limit exists** in any source we found.
- **"Muscle memory" is the wrong term.** It is spatial memory, and the distinction
  matters: it tolerates resizing but not reordering.
- **Fitts's law is routinely misapplied here.** It describes only time to acquire a
  target as a function of distance and size — it says nothing about memory or search.
  Our win from visibility is removing *search*, not shortening cursor travel. The
  "screen edges are infinite targets" argument is a designer essay, not a study, and is
  irrelevant inside a windowed application.

## 12. Batch work

The dominant surface in this software category is **a table of entities** — rows as
molecules or cells — with everything else hanging off it. Schrödinger's Maestro treats
its Project Table as one of two top-level concepts; LiveDesign puts measured results and
predicted values as **columns in the same table**. Not a chart, and not a chat.
**[sourced — vendor documentation]**

**Selection is the navigation.** Brushing-and-linking is the most consistent interaction
convention here: one selection propagates to every view. DataWarrior documents it —
the plot is "dynamically linked with the Detail Area," hovering a marker shows that
row's detail, right-click gives actions for that row. **[sourced]**

So going from forty ranked candidates into one result is *not* navigation. The ranked
list is the table, detail is linked to selection, and the operator never leaves. This
agrees with §10: no page change, no lost state, nothing moves.

**The triage loop has a name and a primary source.** Shneiderman's Visual
Information-Seeking Mantra — *"overview first, zoom and filter, then details-on-demand"*
— with seven constituent tasks: **overview, zoom, filter, details-on-demand, relate,
history, extract** (IEEE Symposium on Visual Languages, 1996). **[sourced,
peer-reviewed]**

Three consequences we should design to:

- **Details-on-demand is a task, not a screen.** Inspection is transient and cheap,
  taken from *within* the overview, which never leaves. If opening a result replaces the
  list, we have broken the loop.
- **History and extract are two of the original seven.** Provenance and export are
  constituent parts of the triage task, not features bolted on afterwards. Our
  provenance principle (§11) is not a house eccentricity — it has been part of the
  canonical specification of this interaction for thirty years.
- **Relate** — seeing relationships *among* results, such as "these top-ranked genes
  belong to one pathway" — is the task the researcher reports most tools do badly. It
  is therefore the most promising thing to do well, and we currently do not do it at
  all.

**Known gap, flagged honestly:** the mantra assumes the overview is cheap and always
available. For results streaming in over an hour, we need a *partial* overview that is
honest about being partial, and no source addresses that case. **[negative]**

### Triage mechanics

**Selection and inspection are different states and must be modelled separately.**
Maestro exposes three distinct sets: all rows, *selected* rows, and *included* rows —
those currently rendered for inspection. Selection is for bulk action; inclusion is for
looking. **[sourced]**

Conflating them is the specific reason tools lose your place: a click to examine one
item silently destroys the set you had marked. Our data model needs both.

**Any triage action must be visibly undoable.** CELLxGENE's pattern: select a region,
click **subset**, everything else disappears — and an adjacent icon restores the full
set. The restore control sits next to the action, not in a menu. Without a visible way
back, users will not use the filter at all. **[sourced — third-party guides; official
docs 404'd]**

**The cutoff is a live control that writes back into the data.** Cytoscape's diffusion
tool leaves the top 90th percentile selected and lets the user move that threshold
dynamically without re-running, storing the score and rank as **ordinary columns**.
Three things to copy: the default is a *percentile* rather than a constant; it adjusts
without recomputing; and score and rank become regular columns, so they sort, filter and
export like any other data. **[sourced]**

**No precedent for a shortlist.** No tool examined has a built-in flag or
promote-to-shortlist control. The documented practice is a user-added status column —
LiveDesign's freeform columns, used to "track the status of compounds in a synthesis
queue," maintained by hand. **[negative]**

If we build a real shortlist with states, we are ahead of the category rather than
following it. Worth doing, and worth saying so honestly rather than claiming precedent.

### Confidence: do not invent it

**Across LiveDesign, Maestro, Glide, CDD Vault, Benchling, Galaxy, KNIME, Cytoscape and
DataWarrior there is no documented convention for displaying per-result model confidence
or applicability domain.** This is a negative finding across the whole category, not one
vendor's documentation gap. **[negative]**

Largely a considered omission rather than an oversight. Apple's guidance: "If you're not
sure how your confidence values correlate with the quality of your results, it's not a
good idea to convey confidence to people." Google's PAIR warns a confidence display can
be distracting or misinterpreted. A docking score is not a calibrated probability, and
attaching a confidence badge to an uncalibrated number is worse than showing none.
**[sourced guidance; the reading of vendor intent is inference]**

**This applies to us directly.** CellGemma returns no calibrated uncertainty. We must
not manufacture one — no confidence bars, no traffic lights, no percentage certainty.

**What we show instead, because it is real:**
- **Published benchmark figures with their baselines**, which are measured.
- **Observed spread across cells** — run the same perturbation on many real cells and
  show how much the answer moves. That is empirical, computed locally, and honest about
  being precision rather than accuracy.

The second is already implemented and is the strongest number in the demo: one gene
appeared in the top ten in 8 of 8 cells, another in 3 of 8. That is a defensible
statement about stability. A confidence score would not have been.

### When a model *may* show confidence

The counter-example is AlphaFold's pLDDT, and what makes it legitimate is structural:
**it is a second output predicting a measurable error quantity**, validated against real
accuracy on held-out structures — not the score wearing a different label.

> **A score cannot be turned into a confidence by relabelling it. If you have only one
> number, you have no confidence to display.**

That is why the drug-discovery platforms show none: a docking score is a point estimate
*of the thing you care about*, with nothing estimating how wrong it is.

**The test. Show per-result uncertainty only if all three hold:** **[sourced]**

1. **It is a separate output estimating error**, not the score itself.
2. **You have validated that it tracks output quality on held-out data, and can state
   the evidence.** Apple: "If you're not sure how your confidence values correlate with
   the quality of your results, it's not a good idea to convey confidence to people."
3. **It changes what the user should do.** PAIR: "showing more granular confidence can
   be confusing if the impact isn't clear — what should I do when the system is 85.8%
   certain vs. 87% certain?"

**If it passes, present it as AlphaFold does:**

- **Uncertainty in the primary visual channel**, not a badge beside the result. Every
  residue is coloured; you cannot look at the prediction without seeing its confidence.
- **Named categorical bands, each with a prescribed action** — not a continuous number.
  PAIR: "clearly indicate what action a user should take under each category."
- **An explicit "do not interpret" band.** AlphaFold renders its worst outputs and
  labels them unusable rather than hiding them: "<50… should not be interpreted," while
  the files "contain coordinates for all regions, regardless of their pLDDT score. It is
  up to the user to interpret the model judiciously."
- **A second metric for a different class of error.** pLDDT is per-residue; PAE covers
  relational error, because "pLDDT does not measure confidence at such large scales."
  Our analogue: confidence in one gene is not confidence in the *pattern* across genes.
- **Document the failure mode of the confidence signal itself.** AlphaFold's own
  training materials note it over-confidently predicts folded states for certain
  disordered regions.

**Applied to CellGemma: it fails test 1.** One number per gene, no second output
estimating its error. So we show no confidence, and that is the correct answer rather
than a missing feature. When a future adapter passes all three tests, this is the
pattern to follow.

**Input: a file of entities plus a declarative prefilter — never a form per item.**
**[sourced]**

- The batch is **one named, reusable object**. Galaxy's collections do this: the user
  selects datasets, Galaxy **infers structure from their filenames** and shows what it
  inferred, the parameter form is filled in **once**, and the fan-out into N jobs is
  invisible. The operator never sees N forms or hand-maintains N job ids.
- An uploaded list is a **filter**, not a separate mode (DataWarrior: "special filters
  screen against lists of compounds or substructures").
- Prefilter cheaply before computing expensively.

**Negative finding worth knowing:** no tool in this category documents "paste a list of
identifiers into a text box" as a primary input path. Input is always a file or a
selection of existing objects. Our users may well have a gene list sitting in an email,
so we probably want it — but we would be adding an affordance the category does not
have, not following one. **[negative]**

**Partial failure is a first-class state, not a failed run.** Galaxy's `paused` state
exists for exactly this, with "Rerun the errored tool with the option *Resume
dependencies from this job?*". A 400-item batch where 7 items fail is not a lost batch.
**[sourced]**

This is a requirement we did not have. Combined with §7, a batch must: show per-item
state, land results as they complete, survive partial failure, and resume without
recomputing what succeeded.

**Also worth copying:** render a missing value distinctly rather than as a blank — KNIME
uses a red marker. For us a gene the model never named must not look identical to one it
named as unchanged. And keep display order decoupled from data order, as Maestro does,
so sorting a table never changes what the run means. **[sourced]**

## Still open

- Triage mechanics specifically: flagging, promoting to a shortlist, filtering to a
  subset. Research in progress.
- What an occasional user actually fails at, which is unanswerable without watching one.
