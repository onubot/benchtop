# Architecture decisions for an open-source workbench

Written 2026-12-02, when the project turned from a one-off demo into a proposed
open-source product under the Onubot organisation. Evidence and sources are given
so the reasoning can be challenged rather than taken on trust.

## 1. Tauri **or** GPUI — not both

These are alternatives, not layers of one stack.

| | Tauri | GPUI |
|---|---|---|
| UI is written in | HTML / CSS / JS, in a system webview | Rust, drawn on the GPU |
| Our existing interface | ports as-is | thrown away, rewritten |
| Contributor pool | web developers + Rust | Rust developers who will learn an unstable GPU UI framework |
| API stability | 2.x, stable | **pre-1.0, breaking changes between versions** |

**Recommendation: Tauri.** The deciding factor is the project's own goal. The point
of open-sourcing this is to attract contributors, and GPUI narrows the contributor
pool to the intersection of "writes Rust" and "will tolerate an unstable UI
framework" — while discarding a working interface.

GPUI's own documentation states it is "still in active development as we work on the
Zed code editor, and is still pre-1.0. There will often be breaking changes between
versions." There is no stable third-party release: the ecosystem has fragmented into
competing redistributions — `gpui-box`, `xgpui`, `open-gpui`, `gpui-kit` — and these
cannot be mixed, because Rust treats types from separate GPUI packages as distinct.
Choosing GPUI means choosing one of those forks and pinning it.

GPUI is a reasonable choice for a company shipping one flagship app with a Rust team
(Zed, Longbridge Pro). It is a poor choice for a community project that wants drive-by
contributions.

## 2. WebGPU needs verifying before it is promised

Tauri renders in the platform webview — WKWebView on macOS, WebView2 on Windows,
WebKitGTK on Linux. WebGPU availability differs across those and has historically
lagged in WKWebView.

This matters only for 3D work such as protein structure viewing. Before committing:

- Test WebGPU in a Tauri window on each target platform.
- Fall back to WebGL2, which is broadly supported, if WebGPU is not reliably present.
- Or render 3D in a native `wgpu` surface outside the webview, which costs integration
  complexity but removes the dependency on webview support.

Do not advertise WebGPU in the README until it has been demonstrated on all three
platforms.

## 3. The real architectural question is inference, not UI

Today: Python, `mlx-lm`, Apple silicon only. For a distributable desktop app there are
two paths.

**(a) Python as a Tauri sidecar.** Tauri can ship and supervise
a sidecar process. Keeps today's working code. Keeps MLX, which measured highest
throughput among Apple silicon runtimes in the one independent benchmark found
(arXiv 2511.05502, comparing MLX, MLC-LLM, llama.cpp, Ollama and PyTorch MPS; no Rust
framework was tested). Cost: a bundled Python runtime, a larger installer, and
packaging pain.

**(b) Rust-native inference** via `candle`, `mistral.rs` or `mlx-rs`. Cleaner
distribution, single binary. But no head-to-head production comparison of these three
exists as of this writing; `mlx-rs` is a binding layer rather than a finished runtime;
and Metal support in `mistral.rs` has had reported bugs. This is a rewrite with real
risk and no user-visible benefit on day one.

**Decision (revised 2026-12-02): a Swift sidecar on MLX Swift — see DECISIONS.md D3a.** Python remains the reference implementation. Model-specific logic (prompt construction, decoder, result schema) stays in a thin layer with one specification and two implementations, so a future host reimplements inference only.
Revisit when there is evidence, not before.

## 4. What makes this a project rather than a demo

A workbench for one model is a demo. The generalisable thing is the shell:

- **Model adapters.** A common interface — declare inputs, run, return results with
  provenance — so CellGemma is the first adapter, not the architecture. Protein
  structure prediction would be the obvious second.
- **Provenance by construction.** Every number carries where it came from: which model,
  which quantization, which input, which run, or which citation. The UI refuses to
  display a figure that has no source. This is the part worth being known for.
- **Honest reporting built in.** Published benchmark figures and documented limits ship
  beside the model adapter, so a user sees what a model is bad at without having to go
  looking. Our own experience building this is the argument: the first chart we designed
  would have overstated what the model can do, and only reading the benchmark caught it.
- **Local by default.** No account, no telemetry, no data leaving the machine.

## 5. Obligations that come with the medical framing

- The licence must be permissive (Apache-2.0 matches the models) and the README must
  state plainly that this is not a medical device and not for clinical use.
- Contributions that add a model adapter must include that model's documented
  limitations, not only its capabilities.
- No patient data in the repository, in issues, or in test fixtures — ever.

## Settled since this was written

1. **Name and home:** Benchtop, maintained by Onubot, part of AnchorBlock.
2. **Platform:** Apple silicon first. MLX is Apple-only, so cross-platform means a second
   inference backend — real work rather than a flag, and the highest-value contribution
   available from outside.
3. **Protein structure prediction:** roadmap, not v1. A different class of model and a
   much larger visualisation problem.
4. **Workbench stack:** plain HTML, CSS and JavaScript, no framework and no build step.
   A toolchain between a curious researcher and their first change costs more than it
   saves. Easy to reverse; hard to un-add.
5. **Monorepo tooling:** none. Folders, with each part managing itself. Worth adding when
   there is a second package in the same language, not before.

## Still open

- Whether the Python sidecar or a Swift one is right once this is packaged as a desktop
  application. Swift has official MLX bindings and would give a small native binary with
  no interpreter; it costs a third language in the repository. Revisit at packaging time.
- Whether WebGPU is reliably available in the platform webviews we would target. Untested,
  and not to be promised in documentation until it is.
