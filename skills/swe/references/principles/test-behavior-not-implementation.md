# Test Behavior, Not Implementation

Writing, changing or keeping a test. Assert what callers observe: return
values, errors, readable state, effects on outside systems. Imagine two
edits. Break the behavior: a good test fails. Change only the internals: a
good test passes. Derive the expected value from the requirement, never from
the code under test. Assert the error type callers branch on, not its message.
