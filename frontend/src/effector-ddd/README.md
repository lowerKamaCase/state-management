# Effector + DDD

This tab models only concepts confirmed by the API and the user workflow. A
car's attributes and a preparation task's status can change while their IDs
remain stable, so identity matters for both. The catalog row is a read
projection (`CarListItem`) that combines a car with its preparation counters.
The API uses the same terms and meanings, so this example adopts its shapes
without an extra translation layer.

Preparation task titles are trimmed, required, and at most 100 characters;
`preparation-task/domain/parsePreparationTaskTitle.ts` reflects that rule in a
pure function. Task status is `OPEN` or `DONE`. The car form reflects the
backend rules for required fields, lengths, year, price, mileage, and body type.
The backend remains authoritative for all invariants.

There is no evidence here for separate bounded contexts, aggregates, domain
events, behavioral entity classes, or repository/use-case abstractions. The
modules therefore stay domain-oriented and pragmatic: car and task API/query
functions are local to this tab, and the UI composes them explicitly.

`CarCreator` searches existing cars and copies only editable attributes as
starting values for a new car. `CarEditor` changes an existing car. Their
separate components share a form without a create/edit mode switch.

Effector resource/action hooks own mounted server state with isolated
`['effector-ddd', ...]` keys. The page wires car edits, deletion, and task
changes to catalog refresh callbacks. The task dialog owns its task resource
and reports changes to the page; no model imports
another model's internals. `useDebouncedFilter` cancels pending work on reset
and unmount.
