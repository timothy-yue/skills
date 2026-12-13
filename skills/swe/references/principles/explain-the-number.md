# Explain the Number

Before you measure, and before you trust, report or act on a measured number
(speedup, regression, latency, throughput, eval score).

- Write down the decision and the result that would change it. Measure the
  noise floor first. Stop when run-to-run spread exceeds the effect.
- Ask "why not double?" Name the resource or code path that bounds the
  result, from a profile or counters taken during the run.
- Rule out, with evidence, what else the number could measure: errors,
  skipped or cached work, code that never ran, an untuned comparison, noise.
- Warm up, run enough samples, hold machine and data state fixed between
  sides, and report the median with run count and spread.
- For an eval, check that every run did the task and the gap holds across
  trials and models.
