# Model the Domain

Stateful logic, or code that branches a lot or repeats a shape assumption
across files. Encode the domain in a structure: a state machine over
scattered booleans, a typed model over loose parameters, a registry or
discriminated union over branching spread across files, a reducer over ad
hoc mutation. The right structure deletes branches and makes invalid states
unrepresentable. Keep boring code when the shape is clear, local and unlikely
to grow. The sign you skipped this: an if/else chain that grows one branch per
feature, or a second boolean that must stay in sync with the first.
