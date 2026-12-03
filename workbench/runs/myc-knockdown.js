window.CELLGEMMA_RUNS = window.CELLGEMMA_RUNS || {};
window.CELLGEMMA_RUNS["k562"] = {
  "generated_at": "2026-12-03T02:10:58+00:00",
  "model": {
    "id": "google/cellgemma-e4b",
    "quantization": "8-bit",
    "license": "Apache-2.0",
    "released": "2026-12-01",
    "load_seconds": 7.1,
    "quantization_caveat": null
  },
  "machine": {
    "chip": "Apple silicon",
    "memory_gb": null,
    "os": "macOS",
    "runtime": "MLX (Apple silicon)"
  },
  "case": {
    "label": "MYC knockdown",
    "dataset": "k562",
    "cell_line": "K562",
    "tissue": "chronic myeloid leukaemia",
    "cellosaurus": "CVCL_0004",
    "perturbation_text": "Gene knockdown: MYC\nMYC functional EP300\nMYC functional BIN1\nMYC functional MAX\nMYC functional TRRAP\nMYC functional ZBTB17\nMYC functional BRCA1\nMYC functional FBXW7\nMYC functional CDKN2A\nMYC functional TP53\nMYC functional KAT2A\nMYC functional GSK3B\nMYC functional E2F1\nMYC functional CDCA7L\nMYC functional SMAD3\nMYC functional HIF1A\nMYC functional DNMT3A\nMYC functional HDAC1\nMYC functional KAT2B\nMYC functional SKP1\nMYC functional IGF2BP1\nEP300 functional MAX\nEP300 functional TRRAP\nEP300 functional ZBTB17\nEP300 functional BRCA1\nEP300 functional FBXW7\nEP300 functional CDKN2A\nEP300 functional TP53\nEP300 functional KAT2A\nEP300 functional E2F1\nEP300 functional SMAD3\nEP300 functional HIF1A\nEP300 functional HDAC1\nEP300 functional KAT2B\nEP300 functional SKP1\nMAX functional TRRAP\nMAX functional ZBTB17\nTRRAP functional TP53\nTRRAP functional KAT2A\nTRRAP functional E2F1\nTRRAP functional KAT2B\nTRRAP functional SKP1\nZBTB17 functional DNMT3A\nBRCA1 functional CDKN2A\nBRCA1 functional TP53\nBRCA1 functional E2F1\nBRCA1 functional SMAD3\nBRCA1 functional HDAC1\nFBXW7 functional TP53\nFBXW7 functional GSK3B\nFBXW7 functional SKP1\nCDKN2A functional TP53\nCDKN2A functional E2F1\nCDKN2A functional SMAD3\nCDKN2A functional HIF1A\nCDKN2A functional HDAC1\nTP53 functional KAT2A\nTP53 functional GSK3B\nTP53 functional E2F1\nTP53 functional SMAD3\nTP53 functional HIF1A\nTP53 functional DNMT3A\nTP53 functional HDAC1\nTP53 functional KAT2B\nTP53 functional SKP1\nKAT2A functional E2F1\nKAT2A functional HDAC1\nKAT2A functional KAT2B\nGSK3B functional SMAD3\nGSK3B functional SKP1\nE2F1 functional SMAD3\nE2F1 functional HDAC1\nE2F1 functional KAT2B\nSMAD3 functional HIF1A\nSMAD3 functional HDAC1\nSMAD3 functional KAT2B\nSMAD3 functional SKP1\nHIF1A functional HDAC1\nHIF1A functional KAT2B\nDNMT3A functional HDAC1\nHDAC1 functional KAT2B",
    "source": "Documented example from the google/cellgemma-e4b model card"
  },
  "cells_run": 8,
  "timing": {
    "median_seconds": 49.67,
    "total_seconds": 409.57
  },
  "first_run": {
    "dataset": "k562",
    "cell_line": "K562",
    "cell_id": "GGGACCTGTCATGGCC-1",
    "perturbation": "Gene knockdown: MYC\nMYC functional EP300\nMYC functional BIN1\nMYC functional MAX\nMYC functional TRRAP\nMYC functional ZBTB17\nMYC functional BRCA1\nMYC functional FBXW7\nMYC functional CDKN2A\nMYC functional TP53\nMYC functional KAT2A\nMYC functional GSK3B\nMYC functional E2F1\nMYC functional CDCA7L\nMYC functional SMAD3\nMYC functional HIF1A\nMYC functional DNMT3A\nMYC functional HDAC1\nMYC functional KAT2B\nMYC functional SKP1\nMYC functional IGF2BP1\nEP300 functional MAX\nEP300 functional TRRAP\nEP300 functional ZBTB17\nEP300 functional BRCA1\nEP300 functional FBXW7\nEP300 functional CDKN2A\nEP300 functional TP53\nEP300 functional KAT2A\nEP300 functional E2F1\nEP300 functional SMAD3\nEP300 functional HIF1A\nEP300 functional HDAC1\nEP300 functional KAT2B\nEP300 functional SKP1\nMAX functional TRRAP\nMAX functional ZBTB17\nTRRAP functional TP53\nTRRAP functional KAT2A\nTRRAP functional E2F1\nTRRAP functional KAT2B\nTRRAP functional SKP1\nZBTB17 functional DNMT3A\nBRCA1 functional CDKN2A\nBRCA1 functional TP53\nBRCA1 functional E2F1\nBRCA1 functional SMAD3\nBRCA1 functional HDAC1\nFBXW7 functional TP53\nFBXW7 functional GSK3B\nFBXW7 functional SKP1\nCDKN2A functional TP53\nCDKN2A functional E2F1\nCDKN2A functional SMAD3\nCDKN2A functional HIF1A\nCDKN2A functional HDAC1\nTP53 functional KAT2A\nTP53 functional GSK3B\nTP53 functional E2F1\nTP53 functional SMAD3\nTP53 functional HIF1A\nTP53 functional DNMT3A\nTP53 functional HDAC1\nTP53 functional KAT2B\nTP53 functional SKP1\nKAT2A functional E2F1\nKAT2A functional HDAC1\nKAT2A functional KAT2B\nGSK3B functional SMAD3\nGSK3B functional SKP1\nE2F1 functional SMAD3\nE2F1 functional HDAC1\nE2F1 functional KAT2B\nSMAD3 functional HIF1A\nSMAD3 functional HDAC1\nSMAD3 functional KAT2B\nSMAD3 functional SKP1\nHIF1A functional HDAC1\nHIF1A functional KAT2B\nDNMT3A functional HDAC1\nHDAC1 functional KAT2B",
    "n_genes_measured": 18238,
    "n_up": 299,
    "n_down": 300,
    "seconds": 36.27,
    "quantization": "8-bit",
    "model_called": [
      {
        "gene": "PAICS",
        "direction": "down",
        "rank": 0,
        "lfc": -0.8112,
        "baseline_expr": 1.2634
      },
      {
        "gene": "HSPD1",
        "direction": "down",
        "rank": 4,
        "lfc": -0.7891,
        "baseline_expr": 2.62
      },
      {
        "gene": "TCP1",
        "direction": "down",
        "rank": 2,
        "lfc": -0.7565,
        "baseline_expr": 1.449
      },
      {
        "gene": "C1QBP",
        "direction": "down",
        "rank": 8,
        "lfc": -0.7457,
        "baseline_expr": 1.7274
      },
      {
        "gene": "HSPA8",
        "direction": "down",
        "rank": 12,
        "lfc": -0.7219,
        "baseline_expr": 2.1831
      },
      {
        "gene": "PSMG1",
        "direction": "down",
        "rank": 1,
        "lfc": -0.7203,
        "baseline_expr": 1.2434
      },
      {
        "gene": "PTMA",
        "direction": "down",
        "rank": 13,
        "lfc": -0.7151,
        "baseline_expr": 3.1574
      },
      {
        "gene": "NPM1",
        "direction": "down",
        "rank": 5,
        "lfc": -0.7124,
        "baseline_expr": 3.1425
      },
      {
        "gene": "NCL",
        "direction": "down",
        "rank": 10,
        "lfc": -0.6993,
        "baseline_expr": 2.6912
      },
      {
        "gene": "VDAC1",
        "direction": "down",
        "rank": 11,
        "lfc": -0.6873,
        "baseline_expr": 1.1065
      },
      {
        "gene": "SRM",
        "direction": "down",
        "rank": 16,
        "lfc": -0.6309,
        "baseline_expr": 1.3328
      },
      {
        "gene": "TXNIP",
        "direction": "up",
        "rank": 10,
        "lfc": 0.619,
        "baseline_expr": 1.0617
      },
      {
        "gene": "HMGA1",
        "direction": "down",
        "rank": 14,
        "lfc": -0.6139,
        "baseline_expr": 2.4461
      },
      {
        "gene": "RPL12",
        "direction": "down",
        "rank": 6,
        "lfc": -0.6047,
        "baseline_expr": 3.0115
      },
      {
        "gene": "GAPDH",
        "direction": "down",
        "rank": 17,
        "lfc": -0.5846,
        "baseline_expr": 2.8427
      },
      {
        "gene": "HSP90AB1",
        "direction": "down",
        "rank": 15,
        "lfc": -0.5724,
        "baseline_expr": 3.1964
      },
      {
        "gene": "SH3BGRL3",
        "direction": "up",
        "rank": 8,
        "lfc": 0.5698,
        "baseline_expr": 1.3183
      },
      {
        "gene": "VIM",
        "direction": "down",
        "rank": 3,
        "lfc": -0.5594,
        "baseline_expr": 1.7889
      },
      {
        "gene": "RPL4",
        "direction": "down",
        "rank": 7,
        "lfc": -0.556,
        "baseline_expr": 2.7565
      },
      {
        "gene": "YDJC",
        "direction": "down",
        "rank": 21,
        "lfc": -0.5522,
        "baseline_expr": 1.5568
      },
      {
        "gene": "GYPB",
        "direction": "up",
        "rank": 1,
        "lfc": 0.5453,
        "baseline_expr": 1.5277
      },
      {
        "gene": "RACK1",
        "direction": "down",
        "rank": 9,
        "lfc": -0.5393,
        "baseline_expr": 2.8512
      },
      {
        "gene": "NOLC1",
        "direction": "down",
        "rank": 29,
        "lfc": -0.5376,
        "baseline_expr": 1.2562
      },
      {
        "gene": "EEF2",
        "direction": "down",
        "rank": 20,
        "lfc": -0.5295,
        "baseline_expr": 2.676
      },
      {
        "gene": "ALAS2",
        "direction": "up",
        "rank": 7,
        "lfc": 0.5266,
        "baseline_expr": 0.5266
      },
      {
        "gene": "GNL3",
        "direction": "down",
        "rank": 23,
        "lfc": -0.5245,
        "baseline_expr": 0.73
      },
      {
        "gene": "POLR3GL",
        "direction": "up",
        "rank": 0,
        "lfc": 0.5088,
        "baseline_expr": 0.7545
      },
      {
        "gene": "EXOSC8",
        "direction": "down",
        "rank": 18,
        "lfc": -0.5079,
        "baseline_expr": 0.7466
      },
      {
        "gene": "PPID",
        "direction": "down",
        "rank": 19,
        "lfc": -0.5008,
        "baseline_expr": 0.7537
      },
      {
        "gene": "HBZ",
        "direction": "up",
        "rank": 6,
        "lfc": 0.4967,
        "baseline_expr": 2.6711
      },
      {
        "gene": "BLVRB",
        "direction": "up",
        "rank": 2,
        "lfc": 0.4879,
        "baseline_expr": 0.9306
      },
      {
        "gene": "PPA1",
        "direction": "down",
        "rank": 32,
        "lfc": -0.4837,
        "baseline_expr": 1.8908
      },
      {
        "gene": "HSP90AA1",
        "direction": "down",
        "rank": 28,
        "lfc": -0.4836,
        "baseline_expr": 2.9705
      },
      {
        "gene": "ENO1",
        "direction": "down",
        "rank": 33,
        "lfc": -0.482,
        "baseline_expr": 2.3761
      },
      {
        "gene": "PHB2",
        "direction": "down",
        "rank": 38,
        "lfc": -0.4762,
        "baseline_expr": 1.2701
      },
      {
        "gene": "CCT3",
        "direction": "down",
        "rank": 25,
        "lfc": -0.4734,
        "baseline_expr": 2.0456
      },
      {
        "gene": "SLC25A37",
        "direction": "up",
        "rank": 5,
        "lfc": 0.472,
        "baseline_expr": 1.0792
      },
      {
        "gene": "HSPE1",
        "direction": "down",
        "rank": 55,
        "lfc": -0.4683,
        "baseline_expr": 2.5652
      },
      {
        "gene": "NOP56",
        "direction": "down",
        "rank": 35,
        "lfc": -0.4666,
        "baseline_expr": 1.2798
      },
      {
        "gene": "TRAPPC6A",
        "direction": "up",
        "rank": 9,
        "lfc": 0.4472,
        "baseline_expr": 1.0544
      }
    ],
    "total_change": [
      {
        "gene": "PAICS",
        "lfc": -0.8112,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "HSPD1",
        "lfc": -0.7891,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "TCP1",
        "lfc": -0.7565,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "C1QBP",
        "lfc": -0.7457,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "HSPA8",
        "lfc": -0.7219,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "PSMG1",
        "lfc": -0.7203,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "PTMA",
        "lfc": -0.7151,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "NPM1",
        "lfc": -0.7124,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "NCL",
        "lfc": -0.6993,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "VDAC1",
        "lfc": -0.6873,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "SRM",
        "lfc": -0.6309,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "TXNIP",
        "lfc": 0.619,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "HMGA1",
        "lfc": -0.6139,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "RPL12",
        "lfc": -0.6047,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "GAPDH",
        "lfc": -0.5846,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "HSP90AB1",
        "lfc": -0.5724,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "SH3BGRL3",
        "lfc": 0.5698,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "VIM",
        "lfc": -0.5594,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "RPL4",
        "lfc": -0.556,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "YDJC",
        "lfc": -0.5522,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "GYPB",
        "lfc": 0.5453,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "RACK1",
        "lfc": -0.5393,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "NOLC1",
        "lfc": -0.5376,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "EEF2",
        "lfc": -0.5295,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "ALAS2",
        "lfc": 0.5266,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "GNL3",
        "lfc": -0.5245,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "POLR3GL",
        "lfc": 0.5088,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "EXOSC8",
        "lfc": -0.5079,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "PPID",
        "lfc": -0.5008,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "HBZ",
        "lfc": 0.4967,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "BLVRB",
        "lfc": 0.4879,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "PPA1",
        "lfc": -0.4837,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "HSP90AA1",
        "lfc": -0.4836,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "ENO1",
        "lfc": -0.482,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "PHB2",
        "lfc": -0.4762,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "CCT3",
        "lfc": -0.4734,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "SLC25A37",
        "lfc": 0.472,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "HSPE1",
        "lfc": -0.4683,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "NOP56",
        "lfc": -0.4666,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "TRAPPC6A",
        "lfc": 0.4472,
        "direction": "up",
        "in_model_output": true
      }
    ]
  },
  "raw_output_excerpt": "+POLR3GL -PAICS +GYPB -PSMG1 +BLVRB -TCP1 +NENF -VIM +HBD -HSPD1 +SLC25A37 -NPM1 +HBZ -RPL12 +ALAS2 -RPL4 +SH3BGRL3 -C1QBP +TRAPPC6A -RACK1 +TXNIP -NCL +UROD -VDAC1 +SELENOH -HSPA8 +CRYM -PTMA +GYPC -HMGA1 +MYLIP -HSP90AB1 +APOE -SRM +ACP5 -GAPDH +SLC7A8 -EXOSC8 +NDUFA13 -PPID +CD63 -EEF2 +TSC22D1 -YDJC +PSAP -RPL7 +ATP6V1F -GNL3 +CTSL -NOP16 +PRDX5 -CCT3 +LGALS1 -RPS3 +RHCE -RPS12 +BBLN -HSP90AA1 +FAXDC2 -NOLC1 +NPL -RPL23 +ETFB -RPL14 +CPXM1 -PPA1 +ASAH1 -ENO1 +FTH1 -TOMM20 +TUBA1A -NOP56 +UBE2H -RPS13 +MT-CYB -RPS6 +GYPA -PHB2 +NTRK1 -RPL36 +SMIM1 -TKT +GUK1 -RPL19 +PRG2 -RPL10A +C12ORF57 -",
  "trace": {
    "origin": "captured-at-generation",
    "perturbation": "Gene knockdown: MYC\nMYC functional EP300\nMYC functional BIN1\nMYC functional MAX\nMYC functional TRRAP\nMYC functional ZBTB17\nMYC functional BRCA1\nMYC functional FBXW7\nMYC functional CDKN2A\nMYC functional TP53\nMYC functional KAT2A\nMYC functional GSK3B\nMYC functional E2F1\nMYC functional CDCA7L\nMYC functional SMAD3\nMYC functional HIF1A\nMYC functional DNMT3A\nMYC functional HDAC1\nMYC functional KAT2B\nMYC functional SKP1\nMYC functional IGF2BP1\nEP300 functional MAX\nEP300 functional TRRAP\nEP300 functional ZBTB17\nEP300 functional BRCA1\nEP300 functional FBXW7\nEP300 functional CDKN2A\nEP300 functional TP53\nEP300 functional KAT2A\nEP300 functional E2F1\nEP300 functional SMAD3\nEP300 functional HIF1A\nEP300 functional HDAC1\nEP300 functional KAT2B\nEP300 functional SKP1\nMAX functional TRRAP\nMAX functional ZBTB17\nTRRAP functional TP53\nTRRAP functional KAT2A\nTRRAP functional E2F1\nTRRAP functional KAT2B\nTRRAP functional SKP1\nZBTB17 functional DNMT3A\nBRCA1 functional CDKN2A\nBRCA1 functional TP53\nBRCA1 functional E2F1\nBRCA1 functional SMAD3\nBRCA1 functional HDAC1\nFBXW7 functional TP53\nFBXW7 functional GSK3B\nFBXW7 functional SKP1\nCDKN2A functional TP53\nCDKN2A functional E2F1\nCDKN2A functional SMAD3\nCDKN2A functional HIF1A\nCDKN2A functional HDAC1\nTP53 functional KAT2A\nTP53 functional GSK3B\nTP53 functional E2F1\nTP53 functional SMAD3\nTP53 functional HIF1A\nTP53 functional DNMT3A\nTP53 functional HDAC1\nTP53 functional KAT2B\nTP53 functional SKP1\nKAT2A functional E2F1\nKAT2A functional HDAC1\nKAT2A functional KAT2B\nGSK3B functional SMAD3\nGSK3B functional SKP1\nE2F1 functional SMAD3\nE2F1 functional HDAC1\nE2F1 functional KAT2B\nSMAD3 functional HIF1A\nSMAD3 functional HDAC1\nSMAD3 functional KAT2B\nSMAD3 functional SKP1\nHIF1A functional HDAC1\nHIF1A functional KAT2B\nDNMT3A functional HDAC1\nHDAC1 functional KAT2B",
    "cell_id": "GGGACCTGTCATGGCC-1",
    "cell_top_genes": "MT-CO3 MT-CO2 MT-CO1 MT-ND4 MT-ATP6 FTL EEF1A1 RPLP1 RPS12 MT-CYB MT-ND1 RPS3 RPS8 MT-ND3",
    "preamble_head": "Examine how the single-cell sample, captured in 'Source:', responds transcriptionally to the per\u2026",
    "source_head": "MT-CO3 MT-CO2 MT-CO1 MT-ND4 MT-ATP6 FTL EEF1A1 RPLP1 RPS12 MT-CYB MT-ND1 RPS3 RPS8 MT-ND3 RPS27A RPS23 \u2026",
    "source_n": 1000,
    "meanshift_head": "MT-CO3 MT-CO2 MT-CO1 FTL MT-ND4 EEF1A1 MT-ATP6 RPLP1 MT-CYB RPS12 MT-ND1 RPS27A RPS8 MT-ND3 RPS3 FTH1 \u2026",
    "prompt_chars": 14374,
    "nonzero_genes": 6219
  },
  "spread": [
    {
      "cell_id": "GGGACCTGTCATGGCC-1",
      "seconds": 36.27,
      "n_up": 299,
      "n_down": 300,
      "top": [
        {
          "gene": "PAICS",
          "direction": "down",
          "rank": 0,
          "lfc": -0.8112,
          "baseline_expr": 1.2634
        },
        {
          "gene": "HSPD1",
          "direction": "down",
          "rank": 4,
          "lfc": -0.7891,
          "baseline_expr": 2.62
        },
        {
          "gene": "TCP1",
          "direction": "down",
          "rank": 2,
          "lfc": -0.7565,
          "baseline_expr": 1.449
        },
        {
          "gene": "C1QBP",
          "direction": "down",
          "rank": 8,
          "lfc": -0.7457,
          "baseline_expr": 1.7274
        },
        {
          "gene": "HSPA8",
          "direction": "down",
          "rank": 12,
          "lfc": -0.7219,
          "baseline_expr": 2.1831
        },
        {
          "gene": "PSMG1",
          "direction": "down",
          "rank": 1,
          "lfc": -0.7203,
          "baseline_expr": 1.2434
        },
        {
          "gene": "PTMA",
          "direction": "down",
          "rank": 13,
          "lfc": -0.7151,
          "baseline_expr": 3.1574
        },
        {
          "gene": "NPM1",
          "direction": "down",
          "rank": 5,
          "lfc": -0.7124,
          "baseline_expr": 3.1425
        },
        {
          "gene": "NCL",
          "direction": "down",
          "rank": 10,
          "lfc": -0.6993,
          "baseline_expr": 2.6912
        },
        {
          "gene": "VDAC1",
          "direction": "down",
          "rank": 11,
          "lfc": -0.6873,
          "baseline_expr": 1.1065
        }
      ]
    },
    {
      "cell_id": "GCCAACGTCGCAGAGA-1",
      "seconds": 33.9,
      "n_up": 299,
      "n_down": 300,
      "top": [
        {
          "gene": "CCDC85B",
          "direction": "down",
          "rank": 0,
          "lfc": -0.7826,
          "baseline_expr": 0.8993
        },
        {
          "gene": "CYCS",
          "direction": "down",
          "rank": 4,
          "lfc": -0.7347,
          "baseline_expr": 1.6721
        },
        {
          "gene": "NOP56",
          "direction": "down",
          "rank": 6,
          "lfc": -0.7253,
          "baseline_expr": 1.517
        },
        {
          "gene": "MDH2",
          "direction": "down",
          "rank": 3,
          "lfc": -0.6825,
          "baseline_expr": 1.6934
        },
        {
          "gene": "EBNA1BP2",
          "direction": "down",
          "rank": 8,
          "lfc": -0.6748,
          "baseline_expr": 0.7991
        },
        {
          "gene": "SLIRP",
          "direction": "down",
          "rank": 9,
          "lfc": -0.6433,
          "baseline_expr": 1.1566
        },
        {
          "gene": "ARL2",
          "direction": "down",
          "rank": 13,
          "lfc": -0.635,
          "baseline_expr": 0.7586
        },
        {
          "gene": "CTAG2",
          "direction": "down",
          "rank": 10,
          "lfc": -0.6296,
          "baseline_expr": 1.3247
        },
        {
          "gene": "CKB",
          "direction": "down",
          "rank": 15,
          "lfc": -0.6279,
          "baseline_expr": 1.373
        },
        {
          "gene": "NPM3",
          "direction": "down",
          "rank": 11,
          "lfc": -0.6193,
          "baseline_expr": 0.4859
        }
      ]
    },
    {
      "cell_id": "GTATTTCAGGTGCATG-1",
      "seconds": 34.25,
      "n_up": 258,
      "n_down": 325,
      "top": [
        {
          "gene": "GNL3",
          "direction": "down",
          "rank": 0,
          "lfc": -0.7876,
          "baseline_expr": 1.1227
        },
        {
          "gene": "TKT",
          "direction": "down",
          "rank": 2,
          "lfc": -0.7615,
          "baseline_expr": 1.7953
        },
        {
          "gene": "PHB1",
          "direction": "down",
          "rank": 9,
          "lfc": -0.7195,
          "baseline_expr": 1.3955
        },
        {
          "gene": "RUVBL1",
          "direction": "down",
          "rank": 5,
          "lfc": -0.7138,
          "baseline_expr": 0.7798
        },
        {
          "gene": "POLR2H",
          "direction": "down",
          "rank": 8,
          "lfc": -0.7124,
          "baseline_expr": 0.7812
        },
        {
          "gene": "CLNS1A",
          "direction": "down",
          "rank": 6,
          "lfc": -0.7064,
          "baseline_expr": 0.7872
        },
        {
          "gene": "CCT6A",
          "direction": "down",
          "rank": 10,
          "lfc": -0.6855,
          "baseline_expr": 1.4748
        },
        {
          "gene": "GAL",
          "direction": "down",
          "rank": 15,
          "lfc": -0.6824,
          "baseline_expr": 0.7211
        },
        {
          "gene": "NIFK",
          "direction": "down",
          "rank": 1,
          "lfc": -0.6754,
          "baseline_expr": 1.0481
        },
        {
          "gene": "HSPE1",
          "direction": "down",
          "rank": 22,
          "lfc": -0.6735,
          "baseline_expr": 2.2103
        }
      ]
    },
    {
      "cell_id": "TTCGCTGGTAACTTCG-1",
      "seconds": 41.62,
      "n_up": 299,
      "n_down": 300,
      "top": [
        {
          "gene": "HSPA8",
          "direction": "down",
          "rank": 3,
          "lfc": -0.8176,
          "baseline_expr": 2.446
        },
        {
          "gene": "SRM",
          "direction": "down",
          "rank": 0,
          "lfc": -0.8119,
          "baseline_expr": 1.2843
        },
        {
          "gene": "PAICS",
          "direction": "down",
          "rank": 1,
          "lfc": -0.7985,
          "baseline_expr": 1.1638
        },
        {
          "gene": "TRAP1",
          "direction": "down",
          "rank": 4,
          "lfc": -0.7394,
          "baseline_expr": 0.8161
        },
        {
          "gene": "C1QBP",
          "direction": "down",
          "rank": 9,
          "lfc": -0.7316,
          "baseline_expr": 1.7708
        },
        {
          "gene": "MYC",
          "direction": "down",
          "rank": 6,
          "lfc": -0.7178,
          "baseline_expr": 0.8377
        },
        {
          "gene": "EIF3B",
          "direction": "down",
          "rank": 5,
          "lfc": -0.7049,
          "baseline_expr": 1.3041
        },
        {
          "gene": "CCT3",
          "direction": "down",
          "rank": 2,
          "lfc": -0.7034,
          "baseline_expr": 2.066
        },
        {
          "gene": "NPM1",
          "direction": "down",
          "rank": 8,
          "lfc": -0.6732,
          "baseline_expr": 3.4673
        },
        {
          "gene": "NOLC1",
          "direction": "down",
          "rank": 12,
          "lfc": -0.6722,
          "baseline_expr": 0.7285
        }
      ]
    },
    {
      "cell_id": "GTGATGTGTAACTAAG-1",
      "seconds": 91.56,
      "n_up": 276,
      "n_down": 315,
      "top": [
        {
          "gene": "C1QBP",
          "direction": "down",
          "rank": 1,
          "lfc": -0.8472,
          "baseline_expr": 1.7745
        },
        {
          "gene": "TOMM5",
          "direction": "down",
          "rank": 0,
          "lfc": -0.8157,
          "baseline_expr": 1.3424
        },
        {
          "gene": "GAL",
          "direction": "down",
          "rank": 5,
          "lfc": -0.7873,
          "baseline_expr": 0.8715
        },
        {
          "gene": "HSPD1",
          "direction": "down",
          "rank": 8,
          "lfc": -0.7567,
          "baseline_expr": 2.5369
        },
        {
          "gene": "EBNA1BP2",
          "direction": "down",
          "rank": 4,
          "lfc": -0.7369,
          "baseline_expr": 0.9218
        },
        {
          "gene": "EIF3B",
          "direction": "down",
          "rank": 3,
          "lfc": -0.7342,
          "baseline_expr": 0.9245
        },
        {
          "gene": "POLR3K",
          "direction": "down",
          "rank": 7,
          "lfc": -0.7191,
          "baseline_expr": 0.8552
        },
        {
          "gene": "NPM1",
          "direction": "down",
          "rank": 9,
          "lfc": -0.6855,
          "baseline_expr": 3.3449
        },
        {
          "gene": "LDHB",
          "direction": "down",
          "rank": 13,
          "lfc": -0.6543,
          "baseline_expr": 1.9036
        },
        {
          "gene": "NIFK",
          "direction": "down",
          "rank": 2,
          "lfc": -0.6502,
          "baseline_expr": 0.9241
        }
      ]
    },
    {
      "cell_id": "CCCTGATCAGTCTCTC-1",
      "seconds": 52.99,
      "n_up": 235,
      "n_down": 263,
      "top": [
        {
          "gene": "TOMM5",
          "direction": "down",
          "rank": 4,
          "lfc": -0.7156,
          "baseline_expr": 1.0139
        },
        {
          "gene": "RUVBL1",
          "direction": "down",
          "rank": 1,
          "lfc": -0.7143,
          "baseline_expr": 1.1508
        },
        {
          "gene": "NOP56",
          "direction": "down",
          "rank": 6,
          "lfc": -0.6916,
          "baseline_expr": 1.4326
        },
        {
          "gene": "PABPC4",
          "direction": "down",
          "rank": 5,
          "lfc": -0.6825,
          "baseline_expr": 0.9975
        },
        {
          "gene": "MRPL21",
          "direction": "down",
          "rank": 2,
          "lfc": -0.6713,
          "baseline_expr": 1.1055
        },
        {
          "gene": "YRDC",
          "direction": "down",
          "rank": 0,
          "lfc": -0.6697,
          "baseline_expr": 1.2368
        },
        {
          "gene": "PSMA5",
          "direction": "down",
          "rank": 3,
          "lfc": -0.6336,
          "baseline_expr": 1.096
        },
        {
          "gene": "DCTPP1",
          "direction": "down",
          "rank": 10,
          "lfc": -0.6205,
          "baseline_expr": 1.1091
        },
        {
          "gene": "PAICS",
          "direction": "down",
          "rank": 15,
          "lfc": -0.6036,
          "baseline_expr": 1.3808
        },
        {
          "gene": "DCUN1D5",
          "direction": "down",
          "rank": 8,
          "lfc": -0.5928,
          "baseline_expr": 0.9216
        }
      ]
    },
    {
      "cell_id": "CTCTGGTAGCCACTCG-1",
      "seconds": 69.3,
      "n_up": 299,
      "n_down": 299,
      "top": [
        {
          "gene": "HSPE1",
          "direction": "down",
          "rank": 0,
          "lfc": -0.8671,
          "baseline_expr": 2.4193
        },
        {
          "gene": "SRM",
          "direction": "down",
          "rank": 1,
          "lfc": -0.7988,
          "baseline_expr": 1.2076
        },
        {
          "gene": "TOMM40",
          "direction": "down",
          "rank": 2,
          "lfc": -0.7458,
          "baseline_expr": 1.1858
        },
        {
          "gene": "NME1",
          "direction": "down",
          "rank": 8,
          "lfc": -0.729,
          "baseline_expr": 1.6371
        },
        {
          "gene": "NPM1",
          "direction": "down",
          "rank": 4,
          "lfc": -0.7113,
          "baseline_expr": 3.3741
        },
        {
          "gene": "GNL3",
          "direction": "down",
          "rank": 6,
          "lfc": -0.6952,
          "baseline_expr": 1.0675
        },
        {
          "gene": "TRAPPC2L",
          "direction": "down",
          "rank": 3,
          "lfc": -0.6715,
          "baseline_expr": 1.1792
        },
        {
          "gene": "FAM136A",
          "direction": "down",
          "rank": 5,
          "lfc": -0.6665,
          "baseline_expr": 1.0961
        },
        {
          "gene": "SNRPD1",
          "direction": "down",
          "rank": 7,
          "lfc": -0.6635,
          "baseline_expr": 1.7985
        },
        {
          "gene": "HSPD1",
          "direction": "down",
          "rank": 17,
          "lfc": -0.6627,
          "baseline_expr": 2.4955
        }
      ]
    },
    {
      "cell_id": "CATACCCTCTCCGATC-1",
      "seconds": 49.67,
      "n_up": 292,
      "n_down": 308,
      "top": [
        {
          "gene": "HSPA5",
          "direction": "down",
          "rank": 1,
          "lfc": -0.7402,
          "baseline_expr": 2.196
        },
        {
          "gene": "BTG1",
          "direction": "up",
          "rank": 0,
          "lfc": 0.7107,
          "baseline_expr": 1.5426
        },
        {
          "gene": "C1QBP",
          "direction": "down",
          "rank": 12,
          "lfc": -0.7065,
          "baseline_expr": 1.6361
        },
        {
          "gene": "TIMM17A",
          "direction": "down",
          "rank": 5,
          "lfc": -0.6739,
          "baseline_expr": 0.9781
        },
        {
          "gene": "SLIRP",
          "direction": "down",
          "rank": 6,
          "lfc": -0.6729,
          "baseline_expr": 0.7727
        },
        {
          "gene": "DCTPP1",
          "direction": "down",
          "rank": 9,
          "lfc": -0.6668,
          "baseline_expr": 0.7788
        },
        {
          "gene": "SNU13",
          "direction": "down",
          "rank": 4,
          "lfc": -0.6616,
          "baseline_expr": 1.6167
        },
        {
          "gene": "EBNA1BP2",
          "direction": "down",
          "rank": 10,
          "lfc": -0.6599,
          "baseline_expr": 0.7857
        },
        {
          "gene": "FABP5",
          "direction": "down",
          "rank": 19,
          "lfc": -0.6573,
          "baseline_expr": 0.7088
        },
        {
          "gene": "MYC",
          "direction": "down",
          "rank": 13,
          "lfc": -0.6522,
          "baseline_expr": 0.9998
        }
      ]
    }
  ]
};
