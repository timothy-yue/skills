# Forensics

Read-only diagnosis of a live process or a supplied capture (profile, trace,
heap snapshot, spindump). The deliverable is a cited cause, not a fix. Once
the cause is known, re-route to Bug fix or Perf issue.

1. Get the signal. For a live process, capture it on the matching surface:
   a CPU profile for spinning, a heap snapshot for a leak, a trace for a
   visual glitch. A supplied capture is a fixed dataset: read it, don't
   re-run it.
2. Make it queryable. Load it with the format's tool and dump it into
   sqlite, one row per sample, frame or node, before reading.
3. Reduce to the smoking gun: the frames holding the most time and the call
   path to them, the retainer chain from a leaked object to a GC root, or
   the stuck thread and its wait reason.
4. Prove the mechanism. Live: inject instrumentation or hotfix the running
   code and observe the effect. Supplied: diff a paired before-and-after
   capture. Without one, label the finding the strongest hypothesis the
   artifact supports.
5. Map it to source: file, symbol and line. A frame without a source mapping
   is not yet a diagnosis. Resolve the symbols, or say the artifact lacks
   them.

**Reply:** the signal and its format, the reduced finding, how the mechanism
was proven or that it remains a hypothesis, the source location and the
artifact paths.
