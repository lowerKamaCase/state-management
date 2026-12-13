# react-query-vertical-slice-architecture-wrong-way

Intentional counterexample for the architecture comparison. Do not copy this dependency pattern into a real application.

Mutation hooks know the catalog and task query-key prefixes and invalidate those caches directly. Local UI callbacks only close dialogs or clear input fields; they do not coordinate independent data models.

See the [corresponding composition-based version](../react-query-vertical-slice-architecture).
