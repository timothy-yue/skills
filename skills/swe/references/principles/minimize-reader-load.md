# Minimize Reader Load

Shaping or reviewing code that is hard to trace. Collapse layers that only
forward: wrappers with one caller, adapters with one implementation. Shrink
state scope: returns over mutation, locals over fields, fields over module
state. Derive instead of sync. The test: a new reader answers "where does X
come from?" and "what can change X?" in under 30 seconds.
