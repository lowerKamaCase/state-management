# effector-vertical-slice-architecture-wrong-way

Intentional counterexample for the architecture comparison. Do not copy this dependency pattern into a real application.

Catalog, picker, and task resources are module-scope singletons. Mutation hooks import their store, atom, event, subject, or actor and request refresh directly. Local UI callbacks only close dialogs or clear input fields; they do not coordinate independent data models.

See the [corresponding composition-based version](../effector-vertical-slice-architecture).
