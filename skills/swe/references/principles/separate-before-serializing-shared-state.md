# Separate Before Serializing Shared State

Concurrent actors might write the same file, branch, key or object. Give each
actor its own target and merge where the state is read. Serialize (single
writer, lockfile, compare-and-swap) only when one shared target is a real
invariant. Instructions are not concurrency control.
