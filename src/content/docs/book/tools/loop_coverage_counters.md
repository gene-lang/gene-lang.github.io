# Loop coverage counters

`nimble vmcoverage` builds a diagnostic `bin/gene-coverage`: the ordinary
release interpreter with opt-in loop counters compiled in. Counters are off
until `GENE_VM_COUNTERS` names the groups to collect (`loops`, `calls`,
`scopes`, or `all`). The report goes to standard error when the process
exits, or to a tab-separated file when `GENE_VM_COUNTERS_OUT` names one.
Programs produce the same output either way; the ordinary `bin/gene` build
never contains the counters.

```sh
nimble vmcoverage
GENE_VM_COUNTERS=loops bin/gene-coverage run app.gene
GENE_VM_COUNTERS=all GENE_VM_COUNTERS_OUT=/tmp/coverage.tsv bin/gene-coverage run app.gene
```

For each loop the report includes the scan verdict (which fast-loop mode it
qualifies for, or why it was rejected), entry attempts by mode and why an
attempt was skipped, completed iterations, productive entries, and dynamic
exit reasons. Call rows show attempts and which call path ran (small-Int
closure, typed native op, inlined leaf) or the miss reason; framed `for`
loops show entries, items, and whether the iteration scope was reused.
Every row is keyed by source location, function owner, and instruction.

The same binary can disable one mechanism at a time to show what the counters
measure: `GENE_VM_FASTLOOP=0`, `GENE_VM_FASTLOOP_CALLS=0`,
`GENE_VM_FASTLOOP_TRUSTED=0`, `GENE_VM_SMALLINT_CLOSURES=0`, and
`GENE_VM_SCOPE_REUSE=0`. Those switches also exist in the ordinary build;
because they are read once at startup they cost nothing unless set. Measure
performance on the ordinary build, since the counter build is for attribution.
