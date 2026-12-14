# Serializing Gene data

`$serde/write_data` writes a Gene value as text, and `$serde/read_data` reads
it back to an equal value:

```gene runnable
(import $serde/[read_data write_data])
(let original {^name "Ada" ^scores [3 5]})
[(write_data {^a 1}) (== original (read_data (write_data original)))]
# ["(serde_v1 {^a 1})" true]
```

This covers data, not functions or open resources. For named records that
survive a restart, `$store/fs` keeps them in a directory:

```gene
(import $store/fs/[Store open])
(let state (open ^root ".state"))
(try
  (state .Store:put "settings" {^theme "dark"})
  (state .Store:get "settings")
  ensure (state .Store:close))
```
