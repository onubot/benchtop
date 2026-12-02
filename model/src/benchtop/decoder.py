"""The ExpressionDecoder in numpy, so a packaged app need not ship PyTorch.

PyTorch is ~589 MB of the environment and is used for exactly one thing: a
13 -> 32 -> 32 -> 32 -> 1 MLP with 2,619 parameters. In eval mode every layer in it
reduces to arithmetic numpy already does.

The only subtlety is BatchNorm1d. In eval mode it is not batch-dependent — it applies
the stored running statistics as a fixed affine map:

    y = (x - running_mean) / sqrt(running_var + eps) * weight + bias

which is why the port is exact rather than approximate. `verify_against_torch()`
checks that claim numerically instead of asserting it.
"""

from __future__ import annotations

import numpy as np
import safetensors.numpy


class NumpyExpressionDecoder:
    """Same arithmetic as the published torch module, eval mode only."""

    def __init__(self, state: dict, input_dim: int, hidden_dims: list[int], max_exp_arg: float = 88.0):
        self.max_exp_arg = max_exp_arg
        # BatchNorm1d over input_dim + 1 channels, folded to scale/shift.
        eps = 1e-5  # torch default for BatchNorm1d
        rm = state["bn0.running_mean"].astype(np.float32)
        rv = state["bn0.running_var"].astype(np.float32)
        g = state["bn0.weight"].astype(np.float32)
        b = state["bn0.bias"].astype(np.float32)
        self.bn_scale = g / np.sqrt(rv + eps)
        self.bn_shift = b - rm * self.bn_scale

        # mlp.0 is the BatchNorm; Linear layers sit at odd indices after it.
        self.layers = []
        idx, d = 1, input_dim + 1
        for h in hidden_dims:
            self.layers.append((state[f"mlp.{idx}.weight"].astype(np.float32),
                                state[f"mlp.{idx}.bias"].astype(np.float32), True))
            idx += 2  # Linear, then ReLU
            d = h
        self.layers.append((state[f"mlp.{idx}.weight"].astype(np.float32),
                            state[f"mlp.{idx}.bias"].astype(np.float32), False))

    def __call__(self, features: np.ndarray, control_expression: np.ndarray) -> np.ndarray:
        eps = 1e-6
        ctrl = control_expression.astype(np.float32).reshape(-1, 1)
        x = np.concatenate([features.astype(np.float32), ctrl], axis=1)
        x = x * self.bn_scale + self.bn_shift
        for w, b, relu in self.layers:
            x = x @ w.T + b
            if relu:
                x = np.maximum(x, 0.0)
        ctrl_safe = ctrl - np.where(x >= 0, eps, -eps)
        exp_term = np.minimum(x / ctrl_safe, self.max_exp_arg)
        neg_delta = ctrl_safe * (np.exp(exp_term) - 1.0)
        return np.where(x > 0, x, neg_delta) + eps


def load(weights_path: str, input_dim: int, hidden_dims: list[int]) -> NumpyExpressionDecoder:
    return NumpyExpressionDecoder(safetensors.numpy.load_file(weights_path), input_dim, hidden_dims)


def verify_against_torch(dataset: str = "tahoe", n: int = 4000, seed: int = 0) -> dict:
    """Run both implementations on the same random features and compare.

    Returns the worst absolute and relative difference. Anything above float32 noise
    means the port is wrong and must not be used.
    """
    import torch
    from huggingface_hub import hf_hub_download

    from . import cellgemma as cg

    torch_dec, _ = cg.load_decoder(dataset)
    cfg = cg.load_hf_json(f"decoders/{dataset}/config.json")
    w = hf_hub_download(cg.HF_MODEL_ID, f"decoders/{dataset}/model.safetensors")
    np_dec = load(w, cfg["input_dim"], cfg["hidden_dims"])

    rng = np.random.default_rng(seed)
    # Shape the inputs like real ones: flag, rank, two counts, 8-slot task one-hot.
    feats = np.zeros((n, 12), dtype=np.float32)
    feats[:, 0] = rng.integers(0, 2, n)
    feats[:, 1] = rng.integers(0, 2048, n)
    feats[:, 2] = rng.integers(1, 2048, n)
    feats[:, 3] = rng.integers(1, 2048, n)
    feats[:, 11] = 1.0
    ctrl = rng.gamma(1.0, 0.6, n).astype(np.float32)

    with torch.no_grad():
        ref = torch_dec(torch.tensor(feats), torch.tensor(ctrl)).numpy().ravel()
    got = np_dec(feats, ctrl).ravel()

    diff = np.abs(ref - got)
    denom = np.maximum(np.abs(ref), 1e-8)
    return {
        "n": int(n),
        "max_abs_diff": float(diff.max()),
        "max_rel_diff": float((diff / denom).max()),
        "mean_abs_diff": float(diff.mean()),
        "exact_matches": int((diff == 0).sum()),
    }


if __name__ == "__main__":
    import json
    for ds in ("tahoe", "k562"):
        r = verify_against_torch(ds)
        ok = r["max_abs_diff"] < 1e-5
        print(f"{ds}: {'MATCH' if ok else 'MISMATCH'} {json.dumps(r)}")
