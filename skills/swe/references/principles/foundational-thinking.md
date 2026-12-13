# Foundational Thinking

Before writing logic. Get the data shape right first: define core types,
trace every access pattern and pick structures that fit the dominant paths.
Scaffold what every later phase needs (CI, tests, shared types) before
features. Before sharing state between actors, ask what happens if another
actor modifies it concurrently. If the answer is not "nothing", isolate.
