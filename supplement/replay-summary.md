# Reproduction summary

The recorded-run verifier was run on both the original archive and the release copy. It completed successfully in both cases, including rechecking the exact initial cover, the local square proof, all 137 recorded regular boxes, and the seven-shape lower bound at 151/20.

Additionally, both C solvers were rebuilt from the supplied source with directed-rounding compilation flags. One recorded worker from each of the four grid levels was rerun; stdout matched the bundled worker output byte for byte:

| Grid level | Worker | Processed boxes |
|---|---:|---:|
| Coarse (cube solver) | 1 | 334778 |
| Fine (ball solver) | 34 | 2232 |
| Deep (ball solver) | 356 | 1864 |
| Micro (ball solver) | 1428 | 7914 |

These are spot replays, **not** an independent re-execution of all 33 workers or a second implementation of the exclusion tests. See the archive's README for the full rebuild instructions and computational assumptions.

The release archive normalizes machine-local path prefixes and updates the affected provenance and package hashes. All proof computations, worker outputs, numerical parameters, solver source, and solver binaries are unchanged. The provenance note inside the archive retains the original file hashes.
