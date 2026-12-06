# Effector + Atomic Design

This tab repeats the car CRUD, filters, sorting, pagination, and preparation tasks using an Atomic Design UI hierarchy and scoped Effector resource/action hooks.

`CarCreator` and `CarEditor` are separate controllers. The creator can search
and page through existing cars, copy editable fields into a new form, and then
create a distinct car; the editor only updates an existing car.

## How the two installed skills were reconciled

- Both describe atoms, molecules, organisms, and templates. Han also names design tokens **quarks** and adds **pages**. `CarsCatalog` groups filters, table, and pagination, like the FSD catalog widget. It lives in `controllers/` as the catalog composition boundary. This example has no `templates/` folder: only one catalog page uses this layout, so a template would merely pass slots through. A template becomes useful when distinct pages share a meaningful layout.
- Han permits local state inside organisms, while jwilger requires presentational components. `CarsFilters` keeps only the input drafts and debounce state, matching the FSD filter component; its props still provide the filter values and callbacks. Query and mutation hooks live in `model/`; `controllers/` and the page connect them to UI.
- Han suggests broad barrel exports. This example imports specific modules, keeping the UI and model contracts visible and avoiding a public index that exposes unrelated internals.
- The "never skip a level" rule applies to meaningful UI composition here. It does not force a one-element wrapper for every `div`, nor a fake intermediate component when no useful interaction exists.

## Dependency and state rules

`pages → controllers / organisms → molecules → atoms → quarks`. `controllers` and `pages` may use `model` hooks. `model` calls `api` functions; one model never imports another model's hook or store. Car list parameters and modal state are created by mounted components. The shared Effector resource/action hooks scope request state to their mounted consumers while the selected HTTP or IndexedDB source remains available through the existing data-source switch.

Each mutation receives an options object such as `useAddPreparationTask({ onSuccess })`. The controller composes refresh callbacks after successful mutations; preparation-task model code does not directly refresh car model code. Props contain only the values and callbacks the UI component uses.
