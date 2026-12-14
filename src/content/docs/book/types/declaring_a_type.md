# Declaring a type

`type` declares a record: a name, which starts uppercase, and the fields it
holds, each with a type. Calling the type with named arguments constructs a
value:

```gene runnable
(type Person ^props {^name Str ^nickname Str?})
(let ada (Person ^name "Ada"))
[ada/name ada/nickname]
# ["Ada" nil]
```

Construction checks the data against the type:

- A missing field fails with `missing required field 'name' for Person`,
  unless the field's type admits `nil`, as `Str?` does.
- A field the type does not declare fails with `Person has no field 'nmae'`.
- A value of the wrong type fails with
  `field 'name' for Person expected Str, got Int`.

Fields can be changed with `set`, and the same check applies:

```gene runnable
(type Person ^props {^name Str})
(let p (Person ^name "Ada"))
(set p/name "Grace")
p/name
# "Grace"
```

> **Watch out:** a field name cannot end in `?`. Optionality belongs to the
> field's type: write `^nickname Str?`, not `^nickname? Str`, which fails
> with `type field 'nickname?' may not end in '?'`.
