"""CellGemma inference on Apple silicon: MLX for the language model, PyTorch for the decoder.

This follows Google's documented recipe exactly. Two deliberate deviations, both
noted where they occur:

  1. Stage 1 (the 4B language model) runs through MLX instead of PyTorch, because
     that is the point of the exercise — it makes the model usable on a laptop.
  2. Stage 2 (the ExpressionDecoder) stays in PyTorch, unported. It is a 13->32->32->32->1
     MLP and runs instantly on CPU, so porting it to MLX would buy nothing and risk a
     silent numerical difference — BatchNorm running statistics are easy to get subtly
     wrong, and a wrong number here would look perfectly plausible on a chart.

Everything else — the preamble wording, section order, the mean-shift baseline, the
feature vector, the sampling parameters — is as the model card specifies, because the
card warns that changing the prompt template degrades predictions.

Source: https://huggingface.co/google/cellgemma-e4b
"""

from __future__ import annotations

import json
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

import numpy as np
import safetensors.torch
import torch
from huggingface_hub import hf_hub_download
from torch import nn

HF_MODEL_ID = "google/cellgemma-e4b"

# Verbatim from the model card. Do not reword: the model was trained on this text.
PREAMBLE = (
    "Examine how the single-cell sample, captured in 'Source:', responds "
    "transcriptionally to the perturbation under the stated experimental "
    "conditions. You are given the dataset-wide average prediction in 'Mean "
    "Global prediction:' and you need to predict the residual from that mean "
    "to the true final expression."
)

# Only these two have control cells shipped in controls_sample.json. Google's own
# demo app hard-codes the same pair. The other decoders have no baseline data.
DATASETS = {
    "tahoe": {"cell_line": "A549", "tissue": "lung adenocarcinoma", "cellosaurus": "CVCL_0023"},
    "k562": {"cell_line": "K562", "tissue": "chronic myeloid leukaemia", "cellosaurus": "CVCL_0004"},
}


# --------------------------------------------------------------------------- data


def load_hf_json(filename: str):
    with open(hf_hub_download(HF_MODEL_ID, filename), encoding="utf-8") as f:
        return json.load(f)


@lru_cache(maxsize=1)
def controls_all() -> dict:
    return load_hf_json("controls_sample.json")


@lru_cache(maxsize=4)
def load_decoder(name: str):
    """The ExpressionDecoder and its global mean deltas, as the card loads them."""
    cfg = load_hf_json(f"decoders/{name}/config.json")
    decoder = ExpressionDecoder(cfg["input_dim"], cfg["hidden_dims"])
    weights = hf_hub_download(HF_MODEL_ID, f"decoders/{name}/model.safetensors")
    decoder.load_state_dict(safetensors.torch.load_file(weights))
    mean_deltas = load_hf_json(f"decoders/{name}/mean_delta_global.json")
    return decoder.eval(), mean_deltas


class ExpressionDecoder(nn.Module):
    """Verbatim from the model card.

    Predicts a per-gene change relative to baseline. The piecewise output keeps
    negative deltas above -control, so predicted expression can never go negative.
    Note the true input width is input_dim + 1: the control expression scalar is
    concatenated inside forward(), and BatchNorm covers all 13 channels.
    """

    def __init__(self, input_dim, hidden_dims, max_exp_arg=88.0):
        super().__init__()
        self.input_dim = input_dim
        self.max_exp_arg = max_exp_arg
        self.bn0 = nn.BatchNorm1d(input_dim + 1)
        layers, d = [self.bn0], input_dim + 1
        for h in hidden_dims:
            layers += [nn.Linear(d, h), nn.ReLU()]
            d = h
        self.mlp = nn.Sequential(*layers, nn.Linear(d, 1))

    def forward(self, features, control_expression):
        eps, ctrl = 1e-6, control_expression.view(-1, 1)
        x = self.mlp(torch.cat([features, ctrl], dim=1))
        ctrl_safe = ctrl - torch.where(x >= 0, eps, -eps)
        exp_term = (x / ctrl_safe).clamp(max=self.max_exp_arg)
        neg_delta = ctrl_safe * (torch.exp(exp_term) - 1.0)
        return torch.where(x > 0, x, neg_delta) + eps


def load_control_cell(dataset: str, cell_idx: int, mean_deltas: dict):
    """Genes, the cell's measured expression, and the mean-shift baseline.

    The baseline is NOT a model call — it is the control cell shifted by the
    decoder's dataset-wide mean delta, floored at zero.
    """
    controls = controls_all()[dataset]
    genes = [g.upper() for g in controls["genes"]]
    cell = controls["cells"][cell_idx]
    ctrl_expr = np.array(cell["expression"], dtype=np.float32)
    md = {k.upper(): float(v) for k, v in mean_deltas.items()}
    mean_vec = np.array([md[g] for g in genes], dtype=np.float32)
    baseline = np.maximum(0.0, ctrl_expr + mean_vec)
    return genes, ctrl_expr, baseline


def top_genes(v: np.ndarray, genes: list[str], k: int = 1000) -> str:
    ranked = [genes[i] for i in np.argsort(v)[::-1] if v[i] > 0]
    return " ".join(ranked[:k])


def build_prompt(perturbation_text: str, genes, ctrl_expr, baseline) -> str:
    return (
        f"{PREAMBLE}\n\n{perturbation_text}\n\n"
        f"Source: {top_genes(ctrl_expr, genes)}\n\n"
        f"Mean Global prediction: {top_genes(baseline, genes)}\n"
        "Target: "
    )


# ---------------------------------------------------------------------- stage one


@dataclass
class Model:
    """The MLX-loaded language model, held so a server can reuse it."""

    path: str
    _model: object = field(default=None, repr=False)
    _tokenizer: object = field(default=None, repr=False)

    def load(self) -> "Model":
        from mlx_lm import load as mlx_load

        self._model, self._tokenizer = mlx_load(self.path)
        return self

    def generate(self, prompt: str, temperature: float = 0.7, max_tokens: int = 8192) -> str:
        """Ranked residual DEGs (+GENE / -GENE), with the card's sampling settings."""
        from mlx_lm import generate as mlx_generate
        from mlx_lm.sample_utils import make_sampler

        tok = self._tokenizer
        # The card's turn format, tokenized with add_special_tokens=False so <bos>
        # is not doubled. We pass token ids to keep that control.
        text = f"<bos><|turn>user\n{prompt}<turn|>\n<|turn>model\n"
        ids = tok.encode(text, add_special_tokens=False)

        eos_ids = {tok.eos_token_id}
        turn_end = tok.convert_tokens_to_ids("<turn|>")
        if turn_end is not None and turn_end >= 0:
            eos_ids.add(turn_end)
        if hasattr(tok, "eos_token_ids") and isinstance(tok.eos_token_ids, set):
            tok.eos_token_ids |= eos_ids

        return mlx_generate(
            self._model,
            tok,
            prompt=ids,
            max_tokens=max_tokens,
            sampler=make_sampler(temp=temperature),
            verbose=False,
        ).strip()


def parse_genes(text: str, gene_to_idx: dict) -> tuple[list, list]:
    tokens = text.split()
    up = [t[1:].upper() for t in tokens if t.startswith("+")]
    down = [t[1:].upper() for t in tokens if t.startswith("-")]
    return (
        [g for g in up if g in gene_to_idx],
        [g for g in down if g in gene_to_idx],
    )


# ---------------------------------------------------------------------- stage two


def reconstruct(text, genes, ctrl_expr, baseline, decoder):
    """(predicted_expr, predicted_lfc) from the generated gene ranking."""
    gene_to_idx = {g: i for i, g in enumerate(genes)}
    up, down = parse_genes(text, gene_to_idx)
    residual_vec = np.zeros_like(baseline)
    if up or down:
        task_oh = [0.0] * 7 + [1.0]  # the mean_global residual task
        feats, ctrl_vals, idxs = [], [], []
        for is_up, g_list in ((1.0, up), (0.0, down)):
            for rank, g in enumerate(g_list):
                idx = gene_to_idx[g]
                feats.append([is_up, float(rank), float(len(up)), float(len(down))] + task_oh)
                ctrl_vals.append(baseline[idx])
                idxs.append(idx)
        with torch.no_grad():
            deltas = decoder(torch.tensor(feats), torch.tensor(ctrl_vals))
        residual_vec[idxs] = deltas.cpu().numpy().flatten()
    predicted_expr = baseline + residual_vec
    return predicted_expr, predicted_expr - ctrl_expr


# ------------------------------------------------------------------------- public


@dataclass
class Prediction:
    dataset: str
    cell_line: str
    cell_id: str
    perturbation: str
    prompt: str
    raw_output: str
    genes: list[str]
    predicted_expr: np.ndarray
    predicted_lfc: np.ndarray
    up_genes: list[str]
    down_genes: list[str]
    seconds: float
    quantization: str

    @property
    def n_up(self) -> int:
        return len(self.up_genes)

    @property
    def n_down(self) -> int:
        return len(self.down_genes)

    def top_changes(self, k: int = 20) -> list[dict]:
        """The k genes that moved most, largest absolute change first.

        IMPORTANT: predicted_lfc is predicted_expr - ctrl_expr, so it contains the
        dataset-wide mean shift as well as this perturbation's residual. Most of
        those genes moved because the average perturbation moves them, not because
        of THIS drug. `in_model_output` marks the ones CellGemma actually named;
        anything else is baseline drift and must not be presented as a finding.
        """
        named = set(self.up_genes) | set(self.down_genes)
        order = np.argsort(np.abs(self.predicted_lfc))[::-1][:k]
        return [
            {
                "gene": self.genes[i],
                "lfc": round(float(self.predicted_lfc[i]), 4),
                "direction": "up" if self.predicted_lfc[i] > 0 else "down",
                "in_model_output": self.genes[i] in named,
            }
            for i in order
            if self.predicted_lfc[i] != 0
        ]

    def model_called_changes(self, k: int = 20) -> list[dict]:
        """Only the genes CellGemma itself named, in the order it ranked them.

        This is the model's actual contribution and the honest thing to put on a
        chart. Rank is the position within the up or down list as generated.
        """
        idx = {g: i for i, g in enumerate(self.genes)}
        rows = []
        for direction, g_list in (("up", self.up_genes), ("down", self.down_genes)):
            for rank, g in enumerate(g_list):
                i = idx[g]
                rows.append(
                    {
                        "gene": g,
                        "direction": direction,
                        "rank": rank,
                        "lfc": round(float(self.predicted_lfc[i]), 4),
                        "baseline_expr": round(float(self.predicted_expr[i]), 4),
                    }
                )
        rows.sort(key=lambda r: abs(r["lfc"]), reverse=True)
        return rows[:k]

    def to_dict(self) -> dict:
        return {
            "dataset": self.dataset,
            "cell_line": self.cell_line,
            "cell_id": self.cell_id,
            "perturbation": self.perturbation,
            "n_genes_measured": len(self.genes),
            "n_up": self.n_up,
            "n_down": self.n_down,
            "seconds": round(self.seconds, 2),
            "quantization": self.quantization,
            # What the model itself named — the honest headline.
            "model_called": self.model_called_changes(40),
            # Total change including the dataset-wide mean shift, for completeness.
            "total_change": self.top_changes(40),
        }


def predict(
    model: Model,
    dataset: str,
    perturbation_text: str,
    cell_idx: int = 0,
    max_tokens: int = 8192,
    quantization: str = "unknown",
) -> Prediction:
    import time

    if dataset not in DATASETS:
        raise ValueError(f"no control cells ship for {dataset!r}; have {list(DATASETS)}")

    decoder, mean_deltas = load_decoder(dataset)
    genes, ctrl_expr, baseline = load_control_cell(dataset, cell_idx, mean_deltas)
    prompt = build_prompt(perturbation_text, genes, ctrl_expr, baseline)

    t0 = time.perf_counter()
    text = model.generate(prompt, max_tokens=max_tokens)
    seconds = time.perf_counter() - t0

    predicted_expr, predicted_lfc = reconstruct(text, genes, ctrl_expr, baseline, decoder)
    up, down = parse_genes(text, {g: i for i, g in enumerate(genes)})

    return Prediction(
        dataset=dataset,
        cell_line=DATASETS[dataset]["cell_line"],
        cell_id=controls_all()[dataset]["cells"][cell_idx]["cell_id"],
        perturbation=perturbation_text,
        # Captured as sent, not rebuilt afterwards: a trace of the run should be a
        # recording, not a reconstruction, even where the reconstruction is exact.
        prompt=prompt,
        raw_output=text,
        genes=genes,
        predicted_expr=predicted_expr,
        predicted_lfc=predicted_lfc,
        up_genes=up,
        down_genes=down,
        seconds=seconds,
        quantization=quantization,
    )


# Google's own two documented examples, kept verbatim so the demo shows cases that
# came from the model's authors rather than ones we invented.
EXAMPLES = {
    "panobinostat": {
        "dataset": "tahoe",
        "label": "Panobinostat, 0.5 µM",
        "perturbation_text": (
            "Drug name: Panobinostat\n"
            "Drug SMILES: Cc1[nH]c2ccccc2c1CCNCc1ccc(/C=C/C(=O)NO)cc1\n"
            "Concentration: 0.5 uM"
        ),
    },
    "myc_knockdown": {
        "dataset": "k562",
        "label": "MYC knockdown",
        "perturbation_text": None,  # built at runtime from kg_sentences.json
    },
}


def myc_knockdown_text() -> str:
    kg = load_hf_json("kg_sentences.json")
    return f"Gene knockdown: {kg['MYC'].strip()}"
