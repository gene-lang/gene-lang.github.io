# Types, messages, and protocols

This chapter declares record types, gives them behavior with messages,
shares behavior across types with protocols, and covers inheritance, enums,
and the type expressions used in annotations.

## Sections

- [Declaring a type](/docs/book/types/declaring_a_type) — type declares a record: a name, which starts uppercase, and the fields it holds, each with a type. (1.0 KB)
- [Messages](/docs/book/types/messages) — A message inside a type gives it behavior. (717 B)
- [Constructors](/docs/book/types/constructors) — Direct construction fills in the fields and runs no code. (513 B)
- [Protocols](/docs/book/types/protocols) — A protocol names a set of messages. (2.0 KB)
- [Deriving an implementation](/docs/book/types/deriving_an_implementation) — A protocol can supply a derive rule that builds an impl for every type that names it in ^derive. (871 B)
- [Inheritance](/docs/book/types/inheritance) — A type may have one parent, written : Parent after its name. (1023 B)
- [Enums](/docs/book/types/enums) — enum declares a type with a fixed set of variants. (469 B)
- [Type expressions](/docs/book/types/type_expressions) — | Expression | Accepts | | --- | --- | | Int, F64, Str, Bool, Sym, Char | that kind of value | |… (1.4 KB)
