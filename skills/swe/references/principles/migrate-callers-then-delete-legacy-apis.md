# Migrate Callers Then Delete Legacy APIs

Introducing a new internal API while old callers exist, and no external user
depends on the old one. Migrate every caller and delete the old API in the
same wave. Update tests to assert the new contract and delete tests that
only pinned the old internals.
