# Prototype

A prototype is a throwaway instrument for one decision. Speed beats polish:
no tests, no abstractions, product code untouched.

1. Name the decision: which behavior, timing, approach or data shape. With
   no decision to make, route to Feature.
2. Build in a scratch directory outside the product source: the smallest
   script or page that exercises the question. When the space is open,
   build two or three labeled variants that run side by side (**Exhaust the
   Design Space**).
3. Observe each variant on the matching surface: log the timing, print the
   output, watch the result. The observation is the test.
4. Recommend one and hand it to Feature for the real build.

**Reply:** the variants, the evidence for each, tradeoffs, the
recommendation, the scratch path, and a plain statement that the prototype
is throwaway.
