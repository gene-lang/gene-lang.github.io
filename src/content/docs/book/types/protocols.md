# Protocols

A protocol names a set of messages. An `impl` supplies them for a type, and
a qualified send, `.Protocol:message`, calls them:

```gene runnable
(protocol Labelled
  (message label [] : Str)
  (message shout [] : Str
    ($str/upper (self .Labelled:label))))
(type Person ^props {^name Str})
(impl Labelled for Person
  (message label [] : Str self/name))
(let ada (Person ^name "Ada"))
[(ada .Labelled:label) (Labelled:label ada) (ada .Labelled:shout)]
# ["Ada" "Ada" "ADA"]
```

- A message with a body in the protocol, such as `shout`, is a default that
  each impl gets unless it supplies its own.
- `Labelled:label` is a callable message value. Pass the receiver as its
  first argument. Both `(Labelled:label ada)` and `(label ada)` after
  `(let label Labelled:label)` evaluate the callee and arguments before
  dispatch. Dispatch uses the scope where the message value was created.
- A dot send evaluates the receiver first and resolves the method at the
  send site before evaluating the remaining arguments. Use a dot send
  for statically specialized dispatch in typed-native functions.
- The qualifier keeps two protocols that use the same message name apart.

> **Watch out:** a protocol message needs its qualifier. A bare
> `(ada .label)` fails with `no message 'label' on Person; protocol messages
> visible here: Labelled:label — use a qualified send`.

> **Watch out:** only a protocol qualifies a message. A type's own message
> is sent bare: `(ada .Person:greet)` fails with `CallKindFault: message
> qualifier must be a Protocol, got type Person`; write `(ada .greet)`.

A protocol with no messages is a marker. `^impl [Audited]` on a type
declares it, and a pattern can test for it:

```gene runnable
(protocol Audited)
(type Payment ^props {^cents Int} ^impl [Audited])
(match (Payment ^cents 250)
  when (p : Audited) "audited"
  else "plain")
# "audited"
```

A protocol whose impl lives in another module is brought in with
`import_impl` ([Modules and packages](/docs/book/modules)).
