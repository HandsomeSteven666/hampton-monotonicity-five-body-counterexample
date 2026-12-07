# A Five-Body Counterexample to Hampton’s Monotonicity Conjecture at a Critical Exponent

**Xiuzhi Yang · December 2026**

For five labeled equal masses, planar central configurations counted modulo translation, positive scaling, and proper rotation satisfy

$$
C_5(151/20)\ge 594 > 474=C_5(A_c),
\qquad A_c\approx 7.563672008373343.
$$

At the critical exponent, each distinct configuration, including the degenerate centered square, is counted once. This refutes the all-parameter monotonicity assertion in that convention. It does **not** compare two regular parameters. Hampton had already described the local bifurcation; the contribution here is the rigorous global count of its critical fiber.

## Read

- [English manuscript (PDF)](manuscript/hampton-counterexample.pdf) and [LaTeX source](manuscript/hampton-counterexample.tex)
- [中文详细证明](manuscript/hampton-counterexample-zh.md)
- [Morse indices near the bifurcation](supplement/near-critical-morse.md) and [pentagon index checker](supplement/verify-pentagon-index.cjs)

## Reproduce

Download the [certificate archive](supplement/hampton-critical-fibre-certificate.zip), extract it, and in the extracted directory run:

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
sha256sum -c SHA256SUMS
python -O verify_recorded.py
```

The recorded-run verifier checks the local interval certificates, exact partition coverage, regular terminal boxes, singular terminal containment, and labeled orbit weights. It does not independently replay all negative decisions in the exhaustive C search. To rebuild the C search and repeat the exhaustion from scratch, run `python rerun_global.py`. Provenance-only binaries in the archive are not executed by the recorded-run verifier.

Upstream code is credited to the [GENChase research project](https://github.com/ChaseHendrick/GENChase/tree/f8ae2ff35b4fc3ff7ba758b203853174ff6ec461/research/five-vortex-equilibria); Apache-2.0 notices are included in the archive. ChatGPT assisted the derivations. The manuscript has not been peer reviewed.
