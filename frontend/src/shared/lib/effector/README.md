# Dynamic Effector models

`useEffectorResource` and `useEffectorAction` create their events, stores and effects inside a lazy `useState` initializer for each mounted consumer. They expose only hooks, and their graphs do not connect to static Effector units. A resource discards results from obsolete requests; an action keeps its own pending and error state.

Effector [marks dynamic unit creation as experimental](https://effector.dev/en/essentials/dynamic-models/) and warns that graph links may retain units in memory. These helpers serve the architecture comparison in this project. They do not prove that every Effector version reclaims all units on unmount.
