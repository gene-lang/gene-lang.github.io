# Which one to use

| Tool | Receives | Runs | Use it for |
| --- | --- | --- | --- |
| function | evaluated values | at run time | ordinary computation |
| macro | syntax | its body at compile time, then the code it returns | new syntax and control-flow wrappers |
| fexpr | syntax | at run time | deliberate interpretation of the syntax it gets |

Prefer a function. Reach for a macro when the caller's code must be wrapped
or rearranged, and for an fexpr only when the syntax itself is the input.
