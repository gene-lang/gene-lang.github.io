# Paths

`$path` works on path strings without touching the filesystem:

```gene runnable
(import $path/[extension join relative])
[(join "reports" "2026" "summary.csv")
 (relative "reports/2026" "reports")
 (extension "summary.csv")]
# ["reports/2026/summary.csv" "2026" ".csv"]
```

`$fs/walk` lists a directory tree as a lazy Stream of records with `path`,
`relative_path`, `kind`, and `size`. Close the Stream if you stop before the
end:

```gene
(let entries ($fs/walk "reports" ^max_depth 2))
(try
  (for entry in entries ($println entry/relative_path))
  ensure (entries .close))
```
