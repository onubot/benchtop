window.CELLGEMMA_RUN = {
 "generated_at": "2026-12-02T05:45:14+00:00",
 "model": {
  "id": "google/cellgemma-e4b",
  "quantization": "8-bit",
  "license": "Apache-2.0",
  "released": "2026-12-01",
  "load_seconds": 3.9,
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
  "median_seconds": 34.22,
  "total_seconds": 301.87
 },
 "first_run": {
  "dataset": "tahoe",
  "cell_line": "A549",
  "cell_id": "95_006_105-lib_1873",
  "perturbation": "Drug name: Panobinostat\nDrug SMILES: Cc1[nH]c2ccccc2c1CCNCc1ccc(/C=C/C(=O)NO)cc1\nConcentration: 0.5 uM",
  "n_genes_measured": 19720,
  "n_up": 300,
  "n_down": 300,
  "seconds": 34.22,
  "quantization": "8-bit",
  "model_called": [
   {
    "gene": "SERPINE1",
    "direction": "down",
    "rank": 1,
    "lfc": -0.4379,
    "baseline_expr": 1.5791
   },
   {
    "gene": "FNDC3B",
    "direction": "down",
    "rank": 5,
    "lfc": -0.4051,
    "baseline_expr": 1.3011
   },
   {
    "gene": "NDRG1",
    "direction": "down",
    "rank": 7,
    "lfc": -0.3739,
    "baseline_expr": 1.1683
   },
   {
    "gene": "MDM2",
    "direction": "down",
    "rank": 0,
    "lfc": -0.3604,
    "baseline_expr": 1.0973
   },
   {
    "gene": "PDE4D",
    "direction": "down",
    "rank": 8,
    "lfc": -0.356,
    "baseline_expr": 0.9698
   },
   {
    "gene": "CA12",
    "direction": "down",
    "rank": 2,
    "lfc": -0.3546,
    "baseline_expr": 0.951
   },
   {
    "gene": "HSP90AA1",
    "direction": "up",
    "rank": 2,
    "lfc": 0.3398,
    "baseline_expr": 0.661
   },
   {
    "gene": "IGFBP3",
    "direction": "down",
    "rank": 11,
    "lfc": -0.3296,
    "baseline_expr": 0.5466
   },
   {
    "gene": "MYH9",
    "direction": "up",
    "rank": 25,
    "lfc": 0.319,
    "baseline_expr": 0.7445
   },
   {
    "gene": "PTPRJ",
    "direction": "down",
    "rank": 3,
    "lfc": -0.3104,
    "baseline_expr": 0.7391
   },
   {
    "gene": "GRB10",
    "direction": "down",
    "rank": 6,
    "lfc": -0.3066,
    "baseline_expr": 0.7429
   },
   {
    "gene": "SMAD3",
    "direction": "down",
    "rank": 4,
    "lfc": -0.3057,
    "baseline_expr": 1.01
   },
   {
    "gene": "USP34",
    "direction": "down",
    "rank": 14,
    "lfc": -0.2971,
    "baseline_expr": 0.8886
   },
   {
    "gene": "HSP90AB1",
    "direction": "up",
    "rank": 42,
    "lfc": 0.2877,
    "baseline_expr": 1.0645
   },
   {
    "gene": "ITGB1",
    "direction": "down",
    "rank": 13,
    "lfc": -0.28,
    "baseline_expr": 1.0255
   },
   {
    "gene": "PARD3",
    "direction": "down",
    "rank": 22,
    "lfc": -0.2754,
    "baseline_expr": 0.7741
   },
   {
    "gene": "PTK2",
    "direction": "down",
    "rank": 20,
    "lfc": -0.273,
    "baseline_expr": 0.9689
   },
   {
    "gene": "SOD2",
    "direction": "down",
    "rank": 9,
    "lfc": -0.269,
    "baseline_expr": 0.7936
   },
   {
    "gene": "AKT3",
    "direction": "down",
    "rank": 17,
    "lfc": -0.2642,
    "baseline_expr": 0.7167
   },
   {
    "gene": "GBE1",
    "direction": "down",
    "rank": 16,
    "lfc": -0.264,
    "baseline_expr": 0.8372
   },
   {
    "gene": "HSPA8",
    "direction": "up",
    "rank": 33,
    "lfc": 0.2638,
    "baseline_expr": 0.4049
   },
   {
    "gene": "AREG",
    "direction": "up",
    "rank": 5,
    "lfc": 0.2553,
    "baseline_expr": 0.3284
   },
   {
    "gene": "ARL6IP1",
    "direction": "up",
    "rank": 8,
    "lfc": 0.2549,
    "baseline_expr": 0.6297
   },
   {
    "gene": "SPTBN1",
    "direction": "down",
    "rank": 10,
    "lfc": -0.2544,
    "baseline_expr": 1.1205
   },
   {
    "gene": "MT-ATP6",
    "direction": "down",
    "rank": 65,
    "lfc": -0.2531,
    "baseline_expr": 0.5237
   },
   {
    "gene": "CD44",
    "direction": "down",
    "rank": 15,
    "lfc": -0.2524,
    "baseline_expr": 0.5416
   },
   {
    "gene": "H3-3B",
    "direction": "up",
    "rank": 1,
    "lfc": 0.2505,
    "baseline_expr": 0.5717
   },
   {
    "gene": "CBLB",
    "direction": "down",
    "rank": 19,
    "lfc": -0.2491,
    "baseline_expr": 0.6427
   },
   {
    "gene": "SAT1",
    "direction": "up",
    "rank": 7,
    "lfc": 0.2453,
    "baseline_expr": 0.9116
   },
   {
    "gene": "NRIP1",
    "direction": "down",
    "rank": 12,
    "lfc": -0.2449,
    "baseline_expr": 0.4781
   },
   {
    "gene": "RPL35",
    "direction": "up",
    "rank": 11,
    "lfc": 0.2447,
    "baseline_expr": 0.5095
   },
   {
    "gene": "JPT1",
    "direction": "up",
    "rank": 4,
    "lfc": 0.2433,
    "baseline_expr": 0.3163
   },
   {
    "gene": "H1-0",
    "direction": "up",
    "rank": 0,
    "lfc": 0.2431,
    "baseline_expr": 0.3842
   },
   {
    "gene": "DHRS2",
    "direction": "up",
    "rank": 3,
    "lfc": 0.2422,
    "baseline_expr": 0.2422
   },
   {
    "gene": "TRPM7",
    "direction": "down",
    "rank": 18,
    "lfc": -0.2409,
    "baseline_expr": 0.768
   },
   {
    "gene": "BIRC6",
    "direction": "down",
    "rank": 31,
    "lfc": -0.2363,
    "baseline_expr": 0.8898
   },
   {
    "gene": "RRM2",
    "direction": "up",
    "rank": 6,
    "lfc": 0.2328,
    "baseline_expr": 0.27
   },
   {
    "gene": "ERO1A",
    "direction": "down",
    "rank": 28,
    "lfc": -0.2319,
    "baseline_expr": 0.5791
   },
   {
    "gene": "CALR",
    "direction": "up",
    "rank": 19,
    "lfc": 0.2314,
    "baseline_expr": 0.4362
   },
   {
    "gene": "KANSL1",
    "direction": "down",
    "rank": 26,
    "lfc": -0.2311,
    "baseline_expr": 0.805
   }
  ],
  "total_change": [
   {
    "gene": "SERPINE1",
    "lfc": -0.4379,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "FNDC3B",
    "lfc": -0.4051,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "NDRG1",
    "lfc": -0.3739,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "MDM2",
    "lfc": -0.3604,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "PDE4D",
    "lfc": -0.356,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "CA12",
    "lfc": -0.3546,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "HSP90AA1",
    "lfc": 0.3398,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "IGFBP3",
    "lfc": -0.3296,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "MYH9",
    "lfc": 0.319,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "PTPRJ",
    "lfc": -0.3104,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "GRB10",
    "lfc": -0.3066,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "SMAD3",
    "lfc": -0.3057,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "USP34",
    "lfc": -0.2971,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "HSP90AB1",
    "lfc": 0.2877,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "ITGB1",
    "lfc": -0.28,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "PARD3",
    "lfc": -0.2754,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "PTK2",
    "lfc": -0.273,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "SOD2",
    "lfc": -0.269,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "AKT3",
    "lfc": -0.2642,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "GBE1",
    "lfc": -0.264,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "HSPA8",
    "lfc": 0.2638,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "AREG",
    "lfc": 0.2553,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "ARL6IP1",
    "lfc": 0.2549,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "SPTBN1",
    "lfc": -0.2544,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "MT-ATP6",
    "lfc": -0.2531,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "CD44",
    "lfc": -0.2524,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "H3-3B",
    "lfc": 0.2505,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "CBLB",
    "lfc": -0.2491,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "SAT1",
    "lfc": 0.2453,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "NRIP1",
    "lfc": -0.2449,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "RPL35",
    "lfc": 0.2447,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "JPT1",
    "lfc": 0.2433,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "H1-0",
    "lfc": 0.2431,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "DHRS2",
    "lfc": 0.2422,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "TRPM7",
    "lfc": -0.2409,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "BIRC6",
    "lfc": -0.2363,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "RRM2",
    "lfc": 0.2328,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "ERO1A",
    "lfc": -0.2319,
    "direction": "down",
    "in_model_output": true
   },
   {
    "gene": "CALR",
    "lfc": 0.2314,
    "direction": "up",
    "in_model_output": true
   },
   {
    "gene": "KANSL1",
    "lfc": -0.2311,
    "direction": "down",
    "in_model_output": true
   }
  ]
 },
 "raw_output_excerpt": "+H1-0 -MDM2 +H3-3B -SERPINE1 +HSP90AA1 -CA12 +DHRS2 -PTPRJ +JPT1 -SMAD3 +AREG -FNDC3B +RRM2 -GRB10 +SAT1 -NDRG1 +ARL6IP1 -PDE4D +SAA1 -SOD2 +ZSWIM6 -SPTBN1 +RPL35 -IGFBP3 +NOLC1 -NRIP1 +CALM1 -ITGB1 +ALDOA -USP34 +RPS5 -CD44 +CALM2 -GBE1 +HSP90B1 -AKT3 +CLU -TRPM7 +CALR -CBLB +ACTG1 -PTK2 +PRKDC -FA2H +MKI67 -PARD3 +HSPA5 -ITSN2 +TOP2A -MET +MYH9 -SLC41A2 +PABPC1 -KANSL1 +SPTAN1 -RASA2 +TYW1B -ERO1A +FUS -NPEPPS +KRT8 -CHD2 +CENPF -BIRC6 +ACSL3 -STRN3 +HSPA8 -USP9Y +NCAPD2 -RICTOR +CPEB4 -KYNU +CCN1 -HERC4 +SPIDR -LRP1 +CAVIN1 -TFG +CRISPLD2 -USP3 +EGR1 -SLC25A37 +MPRIP -TNIP1 +HSP90AB1 -ANKRD",
 "spread": [
  {
   "cell_id": "95_006_105-lib_1873",
   "seconds": 34.22,
   "n_up": 300,
   "n_down": 300,
   "top": [
    {
     "gene": "SERPINE1",
     "direction": "down",
     "rank": 1,
     "lfc": -0.4379,
     "baseline_expr": 1.5791
    },
    {
     "gene": "FNDC3B",
     "direction": "down",
     "rank": 5,
     "lfc": -0.4051,
     "baseline_expr": 1.3011
    },
    {
     "gene": "NDRG1",
     "direction": "down",
     "rank": 7,
     "lfc": -0.3739,
     "baseline_expr": 1.1683
    },
    {
     "gene": "MDM2",
     "direction": "down",
     "rank": 0,
     "lfc": -0.3604,
     "baseline_expr": 1.0973
    },
    {
     "gene": "PDE4D",
     "direction": "down",
     "rank": 8,
     "lfc": -0.356,
     "baseline_expr": 0.9698
    },
    {
     "gene": "CA12",
     "direction": "down",
     "rank": 2,
     "lfc": -0.3546,
     "baseline_expr": 0.951
    },
    {
     "gene": "HSP90AA1",
     "direction": "up",
     "rank": 2,
     "lfc": 0.3398,
     "baseline_expr": 0.661
    },
    {
     "gene": "IGFBP3",
     "direction": "down",
     "rank": 11,
     "lfc": -0.3296,
     "baseline_expr": 0.5466
    },
    {
     "gene": "MYH9",
     "direction": "up",
     "rank": 25,
     "lfc": 0.319,
     "baseline_expr": 0.7445
    },
    {
     "gene": "PTPRJ",
     "direction": "down",
     "rank": 3,
     "lfc": -0.3104,
     "baseline_expr": 0.7391
    }
   ]
  },
  {
   "cell_id": "96_177_108-lib_1873",
   "seconds": 33.19,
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
     "gene": "PDE10A",
     "direction": "down",
     "rank": 2,
     "lfc": -0.4404,
     "baseline_expr": 1.5441
    },
    {
     "gene": "EFNA5",
     "direction": "down",
     "rank": 4,
     "lfc": -0.4217,
     "baseline_expr": 1.3613
    },
    {
     "gene": "AKAP12",
     "direction": "down",
     "rank": 3,
     "lfc": -0.4195,
     "baseline_expr": 1.876
    },
    {
     "gene": "IGFBP3",
     "direction": "down",
     "rank": 8,
     "lfc": -0.417,
     "baseline_expr": 1.2049
    },
    {
     "gene": "MYO1E",
     "direction": "down",
     "rank": 7,
     "lfc": -0.405,
     "baseline_expr": 1.456
    },
    {
     "gene": "PHLDB2",
     "direction": "down",
     "rank": 1,
     "lfc": -0.394,
     "baseline_expr": 1.6701
    },
    {
     "gene": "PHLDB2",
     "direction": "down",
     "rank": 12,
     "lfc": -0.394,
     "baseline_expr": 1.6701
    },
    {
     "gene": "KYNU",
     "direction": "down",
     "rank": 5,
     "lfc": -0.3833,
     "baseline_expr": 1.3791
    },
    {
     "gene": "EHBP1",
     "direction": "down",
     "rank": 9,
     "lfc": -0.3661,
     "baseline_expr": 1.054
    }
   ]
  },
  {
   "cell_id": "96_165_083-lib_1882",
   "seconds": 33.25,
   "n_up": 300,
   "n_down": 300,
   "top": [
    {
     "gene": "PDE4D",
     "direction": "down",
     "rank": 1,
     "lfc": -0.5004,
     "baseline_expr": 1.7659
    },
    {
     "gene": "FNDC3B",
     "direction": "down",
     "rank": 3,
     "lfc": -0.4427,
     "baseline_expr": 1.5005
    },
    {
     "gene": "AKAP12",
     "direction": "down",
     "rank": 0,
     "lfc": -0.4364,
     "baseline_expr": 1.8633
    },
    {
     "gene": "EFNA5",
     "direction": "down",
     "rank": 2,
     "lfc": -0.4335,
     "baseline_expr": 1.3578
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
     "rank": 0,
     "lfc": 0.3442,
     "baseline_expr": 0.5964
    },
    {
     "gene": "NDRG1",
     "direction": "down",
     "rank": 15,
     "lfc": -0.3442,
     "baseline_expr": 1.3314
    },
    {
     "gene": "OSMR",
     "direction": "down",
     "rank": 7,
     "lfc": -0.3419,
     "baseline_expr": 0.8626
    },
    {
     "gene": "ITGA2",
     "direction": "down",
     "rank": 5,
     "lfc": -0.3373,
     "baseline_expr": 1.0568
    }
   ]
  },
  {
   "cell_id": "96_117_129-lib_1885",
   "seconds": 34.04,
   "n_up": 300,
   "n_down": 300,
   "top": [
    {
     "gene": "EFNA5",
     "direction": "down",
     "rank": 2,
     "lfc": -0.4778,
     "baseline_expr": 1.7107
    },
    {
     "gene": "AKAP12",
     "direction": "down",
     "rank": 0,
     "lfc": -0.4521,
     "baseline_expr": 1.989
    },
    {
     "gene": "PDE4D",
     "direction": "down",
     "rank": 4,
     "lfc": -0.4294,
     "baseline_expr": 1.3444
    },
    {
     "gene": "THSD4",
     "direction": "down",
     "rank": 3,
     "lfc": -0.3928,
     "baseline_expr": 1.0151
    },
    {
     "gene": "EEF2",
     "direction": "up",
     "rank": 5,
     "lfc": 0.3632,
     "baseline_expr": 0.7847
    },
    {
     "gene": "SMAD3",
     "direction": "down",
     "rank": 1,
     "lfc": -0.3566,
     "baseline_expr": 1.2568
    },
    {
     "gene": "FNDC3B",
     "direction": "down",
     "rank": 13,
     "lfc": -0.3565,
     "baseline_expr": 1.3132
    },
    {
     "gene": "MYH9",
     "direction": "up",
     "rank": 16,
     "lfc": 0.3524,
     "baseline_expr": 0.7739
    },
    {
     "gene": "GRB10",
     "direction": "down",
     "rank": 6,
     "lfc": -0.3447,
     "baseline_expr": 1.0195
    },
    {
     "gene": "RPS3",
     "direction": "up",
     "rank": 8,
     "lfc": 0.3321,
     "baseline_expr": 0.5878
    }
   ]
  },
  {
   "cell_id": "95_017_054-lib_1878",
   "seconds": 34.2,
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
     "rank": 2,
     "lfc": -0.4488,
     "baseline_expr": 1.4779
    },
    {
     "gene": "AKAP12",
     "direction": "down",
     "rank": 3,
     "lfc": -0.4247,
     "baseline_expr": 1.9179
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
     "rank": 1,
     "lfc": -0.4176,
     "baseline_expr": 1.3082
    },
    {
     "gene": "PDE10A",
     "direction": "down",
     "rank": 4,
     "lfc": -0.3732,
     "baseline_expr": 1.1167
    },
    {
     "gene": "MYH9",
     "direction": "up",
     "rank": 13,
     "lfc": 0.3664,
     "baseline_expr": 0.8303
    },
    {
     "gene": "EGFR",
     "direction": "down",
     "rank": 7,
     "lfc": -0.3538,
     "baseline_expr": 0.9377
    },
    {
     "gene": "EEF2",
     "direction": "up",
     "rank": 8,
     "lfc": 0.3505,
     "baseline_expr": 0.7466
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
   "seconds": 35.46,
   "n_up": 300,
   "n_down": 300,
   "top": [
    {
     "gene": "PDE4D",
     "direction": "down",
     "rank": 0,
     "lfc": -0.5708,
     "baseline_expr": 2.2881
    },
    {
     "gene": "PHLDB2",
     "direction": "down",
     "rank": 1,
     "lfc": -0.4623,
     "baseline_expr": 1.6616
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
     "rank": 5,
     "lfc": -0.4056,
     "baseline_expr": 1.3681
    },
    {
     "gene": "KYNU",
     "direction": "down",
     "rank": 4,
     "lfc": -0.4002,
     "baseline_expr": 1.4635
    },
    {
     "gene": "CYP24A1",
     "direction": "down",
     "rank": 3,
     "lfc": -0.3936,
     "baseline_expr": 1.3801
    },
    {
     "gene": "EHBP1",
     "direction": "down",
     "rank": 9,
     "lfc": -0.3713,
     "baseline_expr": 1.094
    },
    {
     "gene": "CSGALNACT1",
     "direction": "down",
     "rank": 7,
     "lfc": -0.3507,
     "baseline_expr": 1.0669
    },
    {
     "gene": "THSD4",
     "direction": "down",
     "rank": 12,
     "lfc": -0.3496,
     "baseline_expr": 1.104
    },
    {
     "gene": "AKAP12",
     "direction": "down",
     "rank": 6,
     "lfc": -0.3495,
     "baseline_expr": 1.4578
    }
   ]
  },
  {
   "cell_id": "96_179_179-lib_1888",
   "seconds": 45.56,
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
     "gene": "FNDC3B",
     "direction": "down",
     "rank": 7,
     "lfc": -0.4114,
     "baseline_expr": 1.4494
    },
    {
     "gene": "THSD4",
     "direction": "down",
     "rank": 6,
     "lfc": -0.3977,
     "baseline_expr": 1.1888
    },
    {
     "gene": "AKAP12",
     "direction": "down",
     "rank": 2,
     "lfc": -0.3888,
     "baseline_expr": 1.5723
    },
    {
     "gene": "RIGI",
     "direction": "down",
     "rank": 5,
     "lfc": -0.3817,
     "baseline_expr": 1.0698
    },
    {
     "gene": "PHLDB2",
     "direction": "down",
     "rank": 4,
     "lfc": -0.373,
     "baseline_expr": 1.1069
    },
    {
     "gene": "RNF213",
     "direction": "down",
     "rank": 9,
     "lfc": -0.3645,
     "baseline_expr": 1.2092
    },
    {
     "gene": "PDE10A",
     "direction": "down",
     "rank": 1,
     "lfc": -0.3567,
     "baseline_expr": 1.6385
    },
    {
     "gene": "PDE10A",
     "direction": "down",
     "rank": 17,
     "lfc": -0.3567,
     "baseline_expr": 1.6385
    },
    {
     "gene": "NCL",
     "direction": "up",
     "rank": 10,
     "lfc": 0.3522,
     "baseline_expr": 0.6671
    }
   ]
  },
  {
   "cell_id": "96_147_141-lib_1872",
   "seconds": 51.95,
   "n_up": 300,
   "n_down": 300,
   "top": [
    {
     "gene": "PDE4D",
     "direction": "down",
     "rank": 1,
     "lfc": -0.4928,
     "baseline_expr": 1.7026
    },
    {
     "gene": "AKAP12",
     "direction": "down",
     "rank": 4,
     "lfc": -0.4484,
     "baseline_expr": 2.1613
    },
    {
     "gene": "THSD4",
     "direction": "down",
     "rank": 3,
     "lfc": -0.4348,
     "baseline_expr": 1.3344
    },
    {
     "gene": "PDE10A",
     "direction": "down",
     "rank": 0,
     "lfc": -0.4306,
     "baseline_expr": 1.3707
    },
    {
     "gene": "IGFBP3",
     "direction": "down",
     "rank": 7,
     "lfc": -0.391,
     "baseline_expr": 0.9603
    },
    {
     "gene": "EFNA5",
     "direction": "down",
     "rank": 9,
     "lfc": -0.344,
     "baseline_expr": 0.999
    },
    {
     "gene": "DOCK5",
     "direction": "down",
     "rank": 5,
     "lfc": -0.3411,
     "baseline_expr": 1.002
    },
    {
     "gene": "TFPI",
     "direction": "down",
     "rank": 6,
     "lfc": -0.3392,
     "baseline_expr": 0.8989
    },
    {
     "gene": "OSMR",
     "direction": "down",
     "rank": 12,
     "lfc": -0.3304,
     "baseline_expr": 1.0043
    },
    {
     "gene": "HSP90AA1",
     "direction": "up",
     "rank": 7,
     "lfc": 0.3303,
     "baseline_expr": 0.8794
    }
   ]
  }
 ],
 "trace": {
  "perturbation": "Drug name: Panobinostat\nDrug SMILES: Cc1[nH]c2ccccc2c1CCNCc1ccc(/C=C/C(=O)NO)cc1\nConcentration: 0.5 uM",
  "cell_id": "95_006_105-lib_1873",
  "cell_top_genes": "SERPINE1 FNDC3B NDRG1 GAPDH MDM2 MT-ND4 ANXA2 SPTBN1 PDE4D SMAD3 ITGB1 CA12 MYO1E PTK2",
  "preamble_head": "Examine how the single-cell sample, captured in 'Source:', responds transcriptionally to the per\u2026",
  "source_head": "SERPINE1 FNDC3B NDRG1 GAPDH MDM2 MT-ND4 ANXA2 SPTBN1 PDE4D SMAD3 ITGB1 CA12 MYO1E PTK2 SPAG9 FTL \u2026",
  "source_n": 1000,
  "meanshift_head": "SERPINE1 FNDC3B NDRG1 MDM2 SPTBN1 GAPDH MT-ND4 ANXA2 SMAD3 ITGB1 CA12 PDE4D SPAG9 MYO1E FTL GOLGA4 \u2026",
  "prompt_chars": 12900,
  "nonzero_genes": 7723,
  "origin": "rebuilt-from-published-inputs (verified identical to capture)"
 }
};
