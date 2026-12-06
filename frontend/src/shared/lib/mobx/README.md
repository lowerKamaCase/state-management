# Scoped MobX models

`useMobxResource` and `useMobxAction` create one observable store per mounted hook. `useMobxSnapshot` subscribes to the store through a MobX reaction and releases that reaction on unmount. It exposes a stable snapshot to React through `useSyncExternalStore`, so consumers do not need an `observer` wrapper. Domain hooks expose only state and commands, not the observable itself.

This React bridge is deliberately small; the car and preparation-task models stay inside each architecture example. MobX also supports the conventional [`observer` component integration](https://mobx.js.org/react-integration.html) when a component reads observable state directly.
