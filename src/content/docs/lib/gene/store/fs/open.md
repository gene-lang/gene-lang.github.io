# $store/fs/open

```gene
$store/fs/open [^root : Str ^mode = nil ^policy = nil]
```

Opens a store that keeps its records in the `^root` directory and returns it; it implements `Store`.

**Errors:** StoreError

**See also:** [book/io/serializing_gene_data](/docs/book/io/serializing_gene_data)

**Introduced in:** [`book/io/serializing_gene_data`](/docs/book/io/serializing_gene_data)

**Source:** `src/gene/lib/store/fs.doc.gene:3`
