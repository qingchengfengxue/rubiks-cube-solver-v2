# Rubik's Cube solver — G1-Sandwich optimal (make.fun)

Solves all 10 cubes in a set with an IDA* two-phase search using a
G1-sandwich meet-in-the-middle phase 2, D4h symmetry reduction and
runtime-generated pruning tables. Deterministic: fixed node budgets,
no clock reads.

- Practice score: **838,982 / 1,000,000** (10/10, mean ~16.7 moves)
- Runtime: ~28 s for the 10-cube practice set (60 s wall budget)
- Node 22, standard library only.

`main.ts` brotli-decompresses the bundled `a` solver into /tmp and runs it.

Licensed under MIT (see LICENSE). Solver design after cuichan4k's
public G1-Sandwich entry for make.fun rubiks-cube-solver-01.
