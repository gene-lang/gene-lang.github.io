# Absence

`nil` is the one value that means "nothing here". A missing key, an omitted
optional field, and an index past the end all read as `nil`, and `??`
supplies a fallback. A mistake is not absence, so a misspelled field raises:

```gene runnable
(type Person ^props {^name Str ^nickname Str?})
(let ada (Person ^name "Ada"))
[ada/nickname (?? ada/nickname "none") (try ada/nmae catch Fault "raised")]
# [nil "none" "raised"]
```

`Str?` is a type that admits `nil`, which is what makes `^nickname` optional
([Absence](/docs/book/values/absence), [Missing and wrong
reads](/docs/book/names/missing_and_wrong_reads)).
