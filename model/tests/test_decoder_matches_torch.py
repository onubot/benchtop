"""The project's core numerical claim: dropping PyTorch changed no results.

model/src/benchtop/decoder.py reimplements the published PyTorch ExpressionDecoder in
numpy, so a packaged application need not ship a 589 MB dependency to run a
2,619-parameter MLP. This test is the evidence for that claim, not a comment asserting it.

Needs the `verify` extra (PyTorch) and downloads only the decoder files, a few hundred KB.
"""

import pytest

torch = pytest.importorskip("torch", reason="install the 'verify' extra to run this")

from benchtop.decoder import verify_against_torch

# float32 arithmetic in a different order; anything larger means the port is wrong.
TOLERANCE = 1e-5


@pytest.mark.parametrize("dataset", ["tahoe", "k562"])
def test_numpy_decoder_matches_torch(dataset):
    result = verify_against_torch(dataset, n=4000)
    assert result["max_abs_diff"] < TOLERANCE, (
        f"{dataset}: numpy decoder diverges from PyTorch by "
        f"{result['max_abs_diff']:.2e} (tolerance {TOLERANCE:.0e}). "
        "The numpy port is not safe to use."
    )
