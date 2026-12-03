window.CELLGEMMA_RUNS = window.CELLGEMMA_RUNS || {};
window.CELLGEMMA_RUNS["tahoe"] = {
  "generated_at": "2026-12-02T07:51:41+00:00",
  "model": {
    "id": "google/cellgemma-e4b",
    "quantization": "8-bit",
    "license": "Apache-2.0",
    "released": "2026-12-01",
    "load_seconds": 4.8,
    "quantization_caveat": null
  },
  "machine": {
    "chip": "Apple silicon",
    "memory_gb": null,
    "os": "macOS",
    "runtime": "MLX (Apple silicon)"
  },
  "case": {
    "label": "Panobinostat, 0.5 \u00b5M",
    "dataset": "tahoe",
    "cell_line": "A549",
    "tissue": "lung adenocarcinoma",
    "cellosaurus": "CVCL_0023",
    "perturbation_text": "Drug name: Panobinostat\nDrug SMILES: Cc1[nH]c2ccccc2c1CCNCc1ccc(/C=C/C(=O)NO)cc1\nConcentration: 0.5 uM",
    "source": "Documented example from the google/cellgemma-e4b model card"
  },
  "cells_run": 8,
  "timing": {
    "median_seconds": 34.35,
    "total_seconds": 305.5
  },
  "first_run": {
    "dataset": "tahoe",
    "cell_line": "A549",
    "cell_id": "95_006_105-lib_1873",
    "perturbation": "Drug name: Panobinostat\nDrug SMILES: Cc1[nH]c2ccccc2c1CCNCc1ccc(/C=C/C(=O)NO)cc1\nConcentration: 0.5 uM",
    "n_genes_measured": 19720,
    "n_up": 300,
    "n_down": 300,
    "seconds": 34.0,
    "quantization": "8-bit",
    "model_called": [
      {
        "gene": "SERPINE1",
        "direction": "down",
        "rank": 0,
        "lfc": -0.4434,
        "baseline_expr": 1.5736
      },
      {
        "gene": "FNDC3B",
        "direction": "down",
        "rank": 4,
        "lfc": -0.4105,
        "baseline_expr": 1.2957
      },
      {
        "gene": "NDRG1",
        "direction": "down",
        "rank": 10,
        "lfc": -0.3574,
        "baseline_expr": 1.1848
      },
      {
        "gene": "MDM2",
        "direction": "down",
        "rank": 2,
        "lfc": -0.3498,
        "baseline_expr": 1.1078
      },
      {
        "gene": "MYH9",
        "direction": "up",
        "rank": 17,
        "lfc": 0.3485,
        "baseline_expr": 0.774
      },
      {
        "gene": "PDE4D",
        "direction": "down",
        "rank": 11,
        "lfc": -0.3399,
        "baseline_expr": 0.986
      },
      {
        "gene": "HSP90AA1",
        "direction": "up",
        "rank": 5,
        "lfc": 0.3281,
        "baseline_expr": 0.6493
      },
      {
        "gene": "PARD3",
        "direction": "down",
        "rank": 8,
        "lfc": -0.3215,
        "baseline_expr": 0.728
      },
      {
        "gene": "SMAD3",
        "direction": "down",
        "rank": 1,
        "lfc": -0.3214,
        "baseline_expr": 0.9943
      },
      {
        "gene": "CA12",
        "direction": "down",
        "rank": 3,
        "lfc": -0.3176,
        "baseline_expr": 0.9879
      },
      {
        "gene": "CA12",
        "direction": "down",
        "rank": 9,
        "lfc": -0.3176,
        "baseline_expr": 0.9879
      },
      {
        "gene": "GRB10",
        "direction": "down",
        "rank": 7,
        "lfc": -0.3015,
        "baseline_expr": 0.748
      },
      {
        "gene": "USP34",
        "direction": "down",
        "rank": 13,
        "lfc": -0.3005,
        "baseline_expr": 0.8852
      },
      {
        "gene": "PTPRJ",
        "direction": "down",
        "rank": 5,
        "lfc": -0.3004,
        "baseline_expr": 0.7491
      },
      {
        "gene": "SQSTM1",
        "direction": "up",
        "rank": 10,
        "lfc": 0.2819,
        "baseline_expr": 0.7791
      },
      {
        "gene": "PTK2",
        "direction": "down",
        "rank": 18,
        "lfc": -0.2799,
        "baseline_expr": 0.962
      },
      {
        "gene": "BIRC6",
        "direction": "down",
        "rank": 19,
        "lfc": -0.2777,
        "baseline_expr": 0.8484
      },
      {
        "gene": "SPTBN1",
        "direction": "down",
        "rank": 6,
        "lfc": -0.2762,
        "baseline_expr": 1.0988
      },
      {
        "gene": "ARL6IP1",
        "direction": "up",
        "rank": 4,
        "lfc": 0.2709,
        "baseline_expr": 0.6456
      },
      {
        "gene": "GBE1",
        "direction": "down",
        "rank": 14,
        "lfc": -0.2707,
        "baseline_expr": 0.8305
      },
      {
        "gene": "AKT3",
        "direction": "down",
        "rank": 16,
        "lfc": -0.2674,
        "baseline_expr": 0.7135
      },
      {
        "gene": "AREG",
        "direction": "up",
        "rank": 3,
        "lfc": 0.2634,
        "baseline_expr": 0.3364
      },
      {
        "gene": "FMNL2",
        "direction": "down",
        "rank": 15,
        "lfc": -0.2608,
        "baseline_expr": 0.8653
      },
      {
        "gene": "SOD2",
        "direction": "down",
        "rank": 12,
        "lfc": -0.2581,
        "baseline_expr": 0.8046
      },
      {
        "gene": "MKI67",
        "direction": "up",
        "rank": 6,
        "lfc": 0.2547,
        "baseline_expr": 0.4595
      },
      {
        "gene": "H3-3B",
        "direction": "up",
        "rank": 0,
        "lfc": 0.2544,
        "baseline_expr": 0.5756
      },
      {
        "gene": "SPAG9",
        "direction": "up",
        "rank": 23,
        "lfc": 0.2478,
        "baseline_expr": 1.4788
      },
      {
        "gene": "CBLB",
        "direction": "down",
        "rank": 20,
        "lfc": -0.2459,
        "baseline_expr": 0.6459
      },
      {
        "gene": "TOP2A",
        "direction": "up",
        "rank": 11,
        "lfc": 0.2441,
        "baseline_expr": 0.5925
      },
      {
        "gene": "SPTAN1",
        "direction": "up",
        "rank": 16,
        "lfc": 0.2413,
        "baseline_expr": 0.3824
      },
      {
        "gene": "H1-0",
        "direction": "up",
        "rank": 1,
        "lfc": 0.2392,
        "baseline_expr": 0.3803
      },
      {
        "gene": "ALDOA",
        "direction": "up",
        "rank": 7,
        "lfc": 0.2371,
        "baseline_expr": 0.7343
      },
      {
        "gene": "PLEC",
        "direction": "up",
        "rank": 30,
        "lfc": 0.2352,
        "baseline_expr": 0.5565
      },
      {
        "gene": "STRN3",
        "direction": "down",
        "rank": 22,
        "lfc": -0.2337,
        "baseline_expr": 0.5603
      },
      {
        "gene": "TRPM7",
        "direction": "down",
        "rank": 21,
        "lfc": -0.2309,
        "baseline_expr": 0.778
      },
      {
        "gene": "RAB1A",
        "direction": "down",
        "rank": 30,
        "lfc": -0.2309,
        "baseline_expr": 0.8053
      },
      {
        "gene": "NRIP1",
        "direction": "down",
        "rank": 17,
        "lfc": -0.2302,
        "baseline_expr": 0.4928
      },
      {
        "gene": "HYCC1",
        "direction": "up",
        "rank": 8,
        "lfc": 0.227,
        "baseline_expr": 0.3001
      },
      {
        "gene": "HSPA8",
        "direction": "up",
        "rank": 53,
        "lfc": 0.2269,
        "baseline_expr": 0.368
      },
      {
        "gene": "NPEPPS",
        "direction": "down",
        "rank": 24,
        "lfc": -0.2233,
        "baseline_expr": 0.5707
      }
    ],
    "total_change": [
      {
        "gene": "SERPINE1",
        "lfc": -0.4434,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "FNDC3B",
        "lfc": -0.4105,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "NDRG1",
        "lfc": -0.3574,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "MDM2",
        "lfc": -0.3498,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "MYH9",
        "lfc": 0.3485,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "PDE4D",
        "lfc": -0.3399,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "HSP90AA1",
        "lfc": 0.3281,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "PARD3",
        "lfc": -0.3215,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "SMAD3",
        "lfc": -0.3214,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "CA12",
        "lfc": -0.3176,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "GRB10",
        "lfc": -0.3015,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "USP34",
        "lfc": -0.3005,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "PTPRJ",
        "lfc": -0.3004,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "SQSTM1",
        "lfc": 0.2819,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "PTK2",
        "lfc": -0.2799,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "BIRC6",
        "lfc": -0.2777,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "SPTBN1",
        "lfc": -0.2762,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "ARL6IP1",
        "lfc": 0.2709,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "GBE1",
        "lfc": -0.2707,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "AKT3",
        "lfc": -0.2674,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "AREG",
        "lfc": 0.2634,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "FMNL2",
        "lfc": -0.2608,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "SOD2",
        "lfc": -0.2581,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "MKI67",
        "lfc": 0.2547,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "H3-3B",
        "lfc": 0.2544,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "SPAG9",
        "lfc": 0.2478,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "CBLB",
        "lfc": -0.2459,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "TOP2A",
        "lfc": 0.2441,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "SPTAN1",
        "lfc": 0.2413,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "H1-0",
        "lfc": 0.2392,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "ALDOA",
        "lfc": 0.2371,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "PLEC",
        "lfc": 0.2352,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "STRN3",
        "lfc": -0.2337,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "TRPM7",
        "lfc": -0.2309,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "RAB1A",
        "lfc": -0.2309,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "NRIP1",
        "lfc": -0.2302,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "HYCC1",
        "lfc": 0.227,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "HSPA8",
        "lfc": 0.2269,
        "direction": "up",
        "in_model_output": true
      },
      {
        "gene": "NPEPPS",
        "lfc": -0.2233,
        "direction": "down",
        "in_model_output": true
      },
      {
        "gene": "JPT1",
        "lfc": 0.2232,
        "direction": "up",
        "in_model_output": true
      }
    ]
  },
  "raw_output_excerpt": "+H3-3B -SERPINE1 +H1-0 -SMAD3 +DHRS2 -MDM2 +AREG -CA12 +ARL6IP1 -FNDC3B +HSP90AA1 -PTPRJ +MKI67 -SPTBN1 +ALDOA -GRB10 +HYCC1 -PARD3 +JPT1 -CA12 +SQSTM1 -NDRG1 +TOP2A -PDE4D +RRM2 -SOD2 +CALM1 -USP34 +CENPF -GBE1 +CRISPLD2 -FMNL2 +SPTAN1 -AKT3 +MYH9 -NRIP1 +SAT1 -PTK2 +TCN2 -BIRC6 +BAIAP2 -CBLB +ZSWIM6 -TRPM7 +MLEC -STRN3 +SPAG9 -ARHGAP5 +TUFT1 -NPEPPS +COTL1 -UBR5 +CALM2 -USP3 +ZFP90 -NBAS +DHRS2 -ITSN2 +DDX5 -USP9Y +PLEC -RAB1A +TAOK3 -SLC41A2 +HSP90B1 -RBPJ +NCAPD2 -KYNU +RGL1 -TM4SF1 +LMCD1 -ANXA2 +TMPRSS9 -ITGB1 +TYW1B -MET +TFPI2 -DOCK5 +DNAJB1 -HERC4 +IFRD1 -CD44 +ATF3 -ERO1A +CALCOCO2 -",
  "trace": {
    "origin": "captured-at-generation",
    "perturbation": "Drug name: Panobinostat\nDrug SMILES: Cc1[nH]c2ccccc2c1CCNCc1ccc(/C=C/C(=O)NO)cc1\nConcentration: 0.5 uM",
    "cell_id": "95_006_105-lib_1873",
    "cell_top_genes": "SERPINE1 FNDC3B NDRG1 GAPDH MDM2 MT-ND4 ANXA2 SPTBN1 PDE4D SMAD3 ITGB1 CA12 MYO1E PTK2",
    "preamble_head": "Examine how the single-cell sample, captured in 'Source:', responds transcriptionally to the per\u2026",
    "source_head": "SERPINE1 FNDC3B NDRG1 GAPDH MDM2 MT-ND4 ANXA2 SPTBN1 PDE4D SMAD3 ITGB1 CA12 MYO1E PTK2 SPAG9 FTL \u2026",
    "source_n": 1000,
    "meanshift_head": "SERPINE1 FNDC3B NDRG1 MDM2 SPTBN1 GAPDH MT-ND4 ANXA2 SMAD3 ITGB1 CA12 PDE4D SPAG9 MYO1E FTL GOLGA4 \u2026",
    "prompt_chars": 12900,
    "nonzero_genes": 7723
  },
  "spread": [
    {
      "cell_id": "95_006_105-lib_1873",
      "seconds": 34.0,
      "n_up": 300,
      "n_down": 300,
      "top": [
        {
          "gene": "SERPINE1",
          "direction": "down",
          "rank": 0,
          "lfc": -0.4434,
          "baseline_expr": 1.5736
        },
        {
          "gene": "FNDC3B",
          "direction": "down",
          "rank": 4,
          "lfc": -0.4105,
          "baseline_expr": 1.2957
        },
        {
          "gene": "NDRG1",
          "direction": "down",
          "rank": 10,
          "lfc": -0.3574,
          "baseline_expr": 1.1848
        },
        {
          "gene": "MDM2",
          "direction": "down",
          "rank": 2,
          "lfc": -0.3498,
          "baseline_expr": 1.1078
        },
        {
          "gene": "MYH9",
          "direction": "up",
          "rank": 17,
          "lfc": 0.3485,
          "baseline_expr": 0.774
        },
        {
          "gene": "PDE4D",
          "direction": "down",
          "rank": 11,
          "lfc": -0.3399,
          "baseline_expr": 0.986
        },
        {
          "gene": "HSP90AA1",
          "direction": "up",
          "rank": 5,
          "lfc": 0.3281,
          "baseline_expr": 0.6493
        },
        {
          "gene": "PARD3",
          "direction": "down",
          "rank": 8,
          "lfc": -0.3215,
          "baseline_expr": 0.728
        },
        {
          "gene": "SMAD3",
          "direction": "down",
          "rank": 1,
          "lfc": -0.3214,
          "baseline_expr": 0.9943
        },
        {
          "gene": "CA12",
          "direction": "down",
          "rank": 3,
          "lfc": -0.3176,
          "baseline_expr": 0.9879
        }
      ]
    },
    {
      "cell_id": "96_177_108-lib_1873",
      "seconds": 33.29,
      "n_up": 300,
      "n_down": 300,
      "top": [
        {
          "gene": "PDE4D",
          "direction": "down",
          "rank": 0,
          "lfc": -0.5907,
          "baseline_expr": 2.4553
        },
        {
          "gene": "PHLDB2",
          "direction": "down",
          "rank": 1,
          "lfc": -0.4558,
          "baseline_expr": 1.6083
        },
        {
          "gene": "PDE10A",
          "direction": "down",
          "rank": 2,
          "lfc": -0.4404,
          "baseline_expr": 1.5441
        },
        {
          "gene": "IGFBP3",
          "direction": "down",
          "rank": 5,
          "lfc": -0.4334,
          "baseline_expr": 1.1885
        },
        {
          "gene": "AKAP12",
          "direction": "down",
          "rank": 3,
          "lfc": -0.4195,
          "baseline_expr": 1.876
        },
        {
          "gene": "EFNA5",
          "direction": "down",
          "rank": 8,
          "lfc": -0.3997,
          "baseline_expr": 1.3833
        },
        {
          "gene": "EHBP1",
          "direction": "down",
          "rank": 11,
          "lfc": -0.3552,
          "baseline_expr": 1.0649
        },
        {
          "gene": "IGFBP4",
          "direction": "down",
          "rank": 7,
          "lfc": -0.3488,
          "baseline_expr": 1.0214
        },
        {
          "gene": "DOCK5",
          "direction": "down",
          "rank": 6,
          "lfc": -0.3482,
          "baseline_expr": 1.1006
        },
        {
          "gene": "CYP24A1",
          "direction": "down",
          "rank": 4,
          "lfc": -0.3378,
          "baseline_expr": 1.0013
        }
      ]
    },
    {
      "cell_id": "96_165_083-lib_1882",
      "seconds": 33.12,
      "n_up": 300,
      "n_down": 300,
      "top": [
        {
          "gene": "PDE4D",
          "direction": "down",
          "rank": 2,
          "lfc": -0.4949,
          "baseline_expr": 1.7714
        },
        {
          "gene": "FNDC3B",
          "direction": "down",
          "rank": 3,
          "lfc": -0.4427,
          "baseline_expr": 1.5005
        },
        {
          "gene": "EFNA5",
          "direction": "down",
          "rank": 1,
          "lfc": -0.4389,
          "baseline_expr": 1.3524
        },
        {
          "gene": "AKAP12",
          "direction": "down",
          "rank": 0,
          "lfc": -0.4364,
          "baseline_expr": 1.8633
        },
        {
          "gene": "NDRG1",
          "direction": "down",
          "rank": 8,
          "lfc": -0.3836,
          "baseline_expr": 1.292
        },
        {
          "gene": "MYH9",
          "direction": "up",
          "rank": 10,
          "lfc": 0.3741,
          "baseline_expr": 0.746
        },
        {
          "gene": "IGFBP3",
          "direction": "down",
          "rank": 13,
          "lfc": -0.3455,
          "baseline_expr": 0.859
        },
        {
          "gene": "CA12",
          "direction": "down",
          "rank": 6,
          "lfc": -0.3453,
          "baseline_expr": 1.0589
        },
        {
          "gene": "HSP90AA1",
          "direction": "up",
          "rank": 2,
          "lfc": 0.3366,
          "baseline_expr": 0.5887
        },
        {
          "gene": "GRB10",
          "direction": "down",
          "rank": 5,
          "lfc": -0.3338,
          "baseline_expr": 0.8949
        }
      ]
    },
    {
      "cell_id": "96_117_129-lib_1885",
      "seconds": 33.8,
      "n_up": 300,
      "n_down": 300,
      "top": [
        {
          "gene": "EFNA5",
          "direction": "down",
          "rank": 0,
          "lfc": -0.4887,
          "baseline_expr": 1.6999
        },
        {
          "gene": "AKAP12",
          "direction": "down",
          "rank": 1,
          "lfc": -0.4466,
          "baseline_expr": 1.9945
        },
        {
          "gene": "PDE4D",
          "direction": "down",
          "rank": 4,
          "lfc": -0.4294,
          "baseline_expr": 1.3444
        },
        {
          "gene": "FNDC3B",
          "direction": "down",
          "rank": 6,
          "lfc": -0.3955,
          "baseline_expr": 1.2742
        },
        {
          "gene": "THSD4",
          "direction": "down",
          "rank": 3,
          "lfc": -0.3928,
          "baseline_expr": 1.0151
        },
        {
          "gene": "MYH9",
          "direction": "up",
          "rank": 6,
          "lfc": 0.3919,
          "baseline_expr": 0.8134
        },
        {
          "gene": "MT-CO3",
          "direction": "down",
          "rank": 41,
          "lfc": -0.3636,
          "baseline_expr": 0.6886
        },
        {
          "gene": "HSP90AB1",
          "direction": "up",
          "rank": 18,
          "lfc": 0.3607,
          "baseline_expr": 1.2108
        },
        {
          "gene": "SMAD3",
          "direction": "down",
          "rank": 2,
          "lfc": -0.3512,
          "baseline_expr": 1.2621
        },
        {
          "gene": "ANXA2",
          "direction": "down",
          "rank": 13,
          "lfc": -0.351,
          "baseline_expr": 1.3825
        }
      ]
    },
    {
      "cell_id": "95_017_054-lib_1878",
      "seconds": 34.35,
      "n_up": 300,
      "n_down": 300,
      "top": [
        {
          "gene": "PDE4D",
          "direction": "down",
          "rank": 0,
          "lfc": -0.5682,
          "baseline_expr": 2.2672
        },
        {
          "gene": "EFNA5",
          "direction": "down",
          "rank": 1,
          "lfc": -0.4543,
          "baseline_expr": 1.4724
        },
        {
          "gene": "AKAP12",
          "direction": "down",
          "rank": 2,
          "lfc": -0.4302,
          "baseline_expr": 1.9123
        },
        {
          "gene": "FNDC3B",
          "direction": "down",
          "rank": 5,
          "lfc": -0.4234,
          "baseline_expr": 1.4461
        },
        {
          "gene": "PHLDB2",
          "direction": "down",
          "rank": 3,
          "lfc": -0.4068,
          "baseline_expr": 1.319
        },
        {
          "gene": "PDE10A",
          "direction": "down",
          "rank": 6,
          "lfc": -0.3624,
          "baseline_expr": 1.1275
        },
        {
          "gene": "IGFBP3",
          "direction": "down",
          "rank": 13,
          "lfc": -0.3466,
          "baseline_expr": 0.8758
        },
        {
          "gene": "MYH9",
          "direction": "up",
          "rank": 18,
          "lfc": 0.3463,
          "baseline_expr": 0.8101
        },
        {
          "gene": "EGFR",
          "direction": "down",
          "rank": 9,
          "lfc": -0.3432,
          "baseline_expr": 0.9484
        },
        {
          "gene": "HSP90AA1",
          "direction": "up",
          "rank": 0,
          "lfc": 0.3428,
          "baseline_expr": 0.5604
        }
      ]
    },
    {
      "cell_id": "96_044_097-lib_1873",
      "seconds": 35.03,
      "n_up": 300,
      "n_down": 300,
      "top": [
        {
          "gene": "PDE4D",
          "direction": "down",
          "rank": 1,
          "lfc": -0.5653,
          "baseline_expr": 2.2937
        },
        {
          "gene": "PHLDB2",
          "direction": "down",
          "rank": 0,
          "lfc": -0.4677,
          "baseline_expr": 1.6562
        },
        {
          "gene": "PDE10A",
          "direction": "down",
          "rank": 2,
          "lfc": -0.449,
          "baseline_expr": 1.6128
        },
        {
          "gene": "PAPPA",
          "direction": "down",
          "rank": 3,
          "lfc": -0.4165,
          "baseline_expr": 1.3572
        },
        {
          "gene": "THSD4",
          "direction": "down",
          "rank": 5,
          "lfc": -0.3876,
          "baseline_expr": 1.066
        },
        {
          "gene": "EHBP1",
          "direction": "down",
          "rank": 6,
          "lfc": -0.3875,
          "baseline_expr": 1.0778
        },
        {
          "gene": "IGFBP4",
          "direction": "down",
          "rank": 4,
          "lfc": -0.3613,
          "baseline_expr": 0.9801
        },
        {
          "gene": "TNS3",
          "direction": "down",
          "rank": 10,
          "lfc": -0.3459,
          "baseline_expr": 1.0215
        },
        {
          "gene": "OSMR",
          "direction": "down",
          "rank": 12,
          "lfc": -0.3413,
          "baseline_expr": 1.0885
        },
        {
          "gene": "AKAP12",
          "direction": "down",
          "rank": 8,
          "lfc": -0.3384,
          "baseline_expr": 1.4689
        }
      ]
    },
    {
      "cell_id": "96_179_179-lib_1888",
      "seconds": 44.25,
      "n_up": 300,
      "n_down": 300,
      "top": [
        {
          "gene": "PDE4D",
          "direction": "down",
          "rank": 0,
          "lfc": -0.5478,
          "baseline_expr": 2.1012
        },
        {
          "gene": "PDE10A",
          "direction": "down",
          "rank": 2,
          "lfc": -0.4416,
          "baseline_expr": 1.5537
        },
        {
          "gene": "THSD4",
          "direction": "down",
          "rank": 5,
          "lfc": -0.4031,
          "baseline_expr": 1.1833
        },
        {
          "gene": "AKAP12",
          "direction": "down",
          "rank": 1,
          "lfc": -0.3943,
          "baseline_expr": 1.5668
        },
        {
          "gene": "FNDC3B",
          "direction": "down",
          "rank": 11,
          "lfc": -0.389,
          "baseline_expr": 1.4718
        },
        {
          "gene": "PHLDB2",
          "direction": "down",
          "rank": 4,
          "lfc": -0.373,
          "baseline_expr": 1.1069
        },
        {
          "gene": "OSMR",
          "direction": "down",
          "rank": 6,
          "lfc": -0.373,
          "baseline_expr": 1.0491
        },
        {
          "gene": "RIGI",
          "direction": "down",
          "rank": 8,
          "lfc": -0.3656,
          "baseline_expr": 1.0859
        },
        {
          "gene": "EFNA5",
          "direction": "down",
          "rank": 10,
          "lfc": -0.3544,
          "baseline_expr": 1.1256
        },
        {
          "gene": "KYNU",
          "direction": "down",
          "rank": 7,
          "lfc": -0.3465,
          "baseline_expr": 1.1881
        }
      ]
    },
    {
      "cell_id": "96_147_141-lib_1872",
      "seconds": 57.67,
      "n_up": 300,
      "n_down": 300,
      "top": [
        {
          "gene": "PDE4D",
          "direction": "down",
          "rank": 3,
          "lfc": -0.4818,
          "baseline_expr": 1.7135
        },
        {
          "gene": "AKAP12",
          "direction": "down",
          "rank": 0,
          "lfc": -0.4707,
          "baseline_expr": 2.1391
        },
        {
          "gene": "THSD4",
          "direction": "down",
          "rank": 2,
          "lfc": -0.4403,
          "baseline_expr": 1.329
        },
        {
          "gene": "PDE10A",
          "direction": "down",
          "rank": 1,
          "lfc": -0.4252,
          "baseline_expr": 1.3761
        },
        {
          "gene": "IGFBP3",
          "direction": "down",
          "rank": 9,
          "lfc": -0.3804,
          "baseline_expr": 0.971
        },
        {
          "gene": "EFNA5",
          "direction": "down",
          "rank": 5,
          "lfc": -0.3654,
          "baseline_expr": 0.9777
        },
        {
          "gene": "OSMR",
          "direction": "down",
          "rank": 11,
          "lfc": -0.3359,
          "baseline_expr": 0.9989
        },
        {
          "gene": "DOCK5",
          "direction": "down",
          "rank": 6,
          "lfc": -0.3358,
          "baseline_expr": 1.0073
        },
        {
          "gene": "EGFR",
          "direction": "down",
          "rank": 8,
          "lfc": -0.333,
          "baseline_expr": 0.8285
        },
        {
          "gene": "KYNU",
          "direction": "down",
          "rank": 7,
          "lfc": -0.33,
          "baseline_expr": 1.0617
        }
      ]
    }
  ]
};
