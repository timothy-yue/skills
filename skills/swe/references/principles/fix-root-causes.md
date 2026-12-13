# Fix Root Causes

Debugging. The root cause is the first place the system did something it
should not, or failed to handle a state it should. Reproduce first, then ask
"why" until the answer is a wrong decision in the code. If the triggering
state is legitimate, handle it where the code broke. If it should never
exist, a guard there hides the bug, so find what produced it. Fix every
instance of the pattern. When the deciding fact took a deep dig, propose the
cheap signal that would have shown it at first look.
