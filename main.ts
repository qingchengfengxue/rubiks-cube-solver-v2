// Entry point: import the bundled G1-Sandwich solver.
// All paths and budgets are fixed; no clock or environment reads.
await import(new URL('./solver.mjs', import.meta.url).href);
