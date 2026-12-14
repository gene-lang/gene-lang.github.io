# gene/output_kind/json_tokens

```gene
gene/output_kind/json_tokens [text : Str] : (List Any)
```

Returns the `{^kind ^text}` token stream a JSON renderer uses: `property` for an object key, `string`, `number`, `literal` for true/false/null, and `punctuation`; whitespace runs have kind 

**Source:** `src/gene/lib/output_kind.gene:352`
