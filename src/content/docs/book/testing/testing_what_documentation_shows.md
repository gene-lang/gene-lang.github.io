# Testing what documentation shows

A ` ```gene runnable ` block in the project's Markdown runs as part of the
project's test suite, so an example in the docs cannot quietly stop working.
Use it for examples that run on their own. Leave a fragment, or code with
side effects such as writing files, as a plain ` ```gene ` block.
