const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const { test } = require('node:test');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const requireFrontend = createRequire(path.join(root, 'package.json'));
const tick = () => {
  return new Promise((resolve) => {
    setImmediate(resolve);
  });
};
const params = { page: 1, pageSize: 20, sortBy: 'createdAt', order: 'desc' };
const car = {
  id: 'car-1',
  brand: 'Toyota',
  model: 'Corolla',
  year: 2020,
  price: 18000,
  mileage: 40000,
  color: 'White',
  bodyType: 'SEDAN',
  createdAt: '',
  updatedAt: '',
};
const result = {
  data: [car],
  meta: { page: 1, pageSize: 20, total: 1, totalPages: 1 },
};

// Test private factories without exporting implementation details in production.
// Relative TS modules use their real source; only the network port is replaced.
function modelLoader(api, packages = {}) {
  const cache = new Map();
  function load(relative) {
    let file = path.isAbsolute(relative)
      ? relative
      : path.join(root, 'src', relative);
    if (!path.extname(file)) {
      file += '.ts';
    }
    if (file.endsWith(path.normalize('shared/entities/car/api/carsApi.ts'))) {
      return api;
    }
    if (cache.has(file)) {
      return cache.get(file).exports;
    }
    let source = fs.readFileSync(file, 'utf8');
    const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
    const privateDeclarations = ast.statements.filter((node) => {
      return (
        (ts.isFunctionDeclaration(node) || ts.isClassDeclaration(node)) &&
        node.name &&
        !node.modifiers?.some((modifier) => {
          return modifier.kind === ts.SyntaxKind.ExportKeyword;
        })
      );
    });
    const privateUnits = ast.statements
      .filter(ts.isVariableStatement)
      .flatMap((node) => {
        return node.declarationList.declarations
          .filter((declaration) => {
            return (
              ts.isIdentifier(declaration.name) &&
              (/^\$/.test(declaration.name.text) ||
                /Fx$/.test(declaration.name.text))
            );
          })
          .map((declaration) => {
            return declaration.name.text;
          });
      });
    source += `\nexport { ${privateDeclarations
      .map((node) => {
        return node.name.text;
      })
      .concat(privateUnits)
      .join(', ')} };\n`;
    const compiled = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText;
    const module = { exports: {} };
    cache.set(file, module);
    const localRequire = (specifier) => {
      if (specifier.startsWith('.')) {
        return load(path.resolve(path.dirname(file), specifier));
      }
      return packages[specifier] ?? requireFrontend(specifier);
    };
    // oxlint-disable-next-line typescript/no-implied-eval -- Test-only compilation of trusted local sources with a fake network port.
    new Function('require', 'module', 'exports', compiled)(
      localRequire,
      module,
      module.exports,
    );
    return module.exports;
  }
  return load;
}

test('Effector read-only stores retain filter/sort pagination coordination', async () => {
  const calls = [];
  const load = modelLoader({
    getCars: async (query) => {
      calls.push(query);
      return result;
    },
  });
  const model = load(
    'effector-page-model/model/create-cars-page-model',
  ).createCarsPageModel();
  const { is } = requireFrontend('effector');
  for (const store of [
    model.filterModel.$filters,
    model.sortModel.$sort,
    model.paginateModel.$page,
    model.listModel.$cars,
  ]) {
    assert.equal(is.targetable(store), false);
  }
  model.paginateModel.pageChanged(3);
  await tick();
  calls.length = 0;
  model.filterModel.filtersChanged({ brand: 'Toyota' });
  await tick();
  assert.equal(model.paginateModel.$page.getState().page, 1);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].page, 1);
  assert.equal(calls[0].brand, 'Toyota');
  assert.deepEqual(model.listModel.$cars.getState(), [car]);
  model.paginateModel.pageChanged(4);
  await tick();
  calls.length = 0;
  model.sortModel.sortChanged({ sortBy: 'price', order: 'asc' });
  await tick();
  assert.equal(calls.length, 1);
  assert.equal(calls[0].page, 1);
  assert.equal(calls[0].sortBy, 'price');
});

test('static Effector adapters read derived units, not writable stores with readonly values', async () => {
  const load = modelLoader({
    getCars: async () => {
      return result;
    },
  });
  const { is } = requireFrontend('effector');
  const modules = [
    'entities/car',
    'features/create-car',
    'features/delete-car',
    'features/filter-cars',
    'features/paginate-cars',
    'features/sort-cars',
    'features/update-car',
  ];
  for (const module of modules) {
    const model = load(`effector/${module}/model/store`);
    for (const [name, unit] of Object.entries(model)) {
      if (name.startsWith('$')) {
        assert.equal(is.store(unit), true);
        assert.equal(
          is.targetable(unit),
          false,
          `${module}.${name} must be a read-only unit`,
        );
      }
    }
  }
  const model = load('effector/entities/car/model/store');
  const observed = [];
  const stop = model.$cars.watch((cars) => {
    observed.push(cars);
  });
  await model.fetchCarsFx(params);
  assert.deepEqual(model.$cars.getState(), [car]);
  assert.equal(observed.length, 2);
  assert.equal(model.$isLoading.getState(), false);
  stop();
});

test('MobX getters react to commands and wrapper changes reset the page once', async () => {
  const calls = [];
  const load = modelLoader({
    getCars: async (query) => {
      calls.push(query);
      return result;
    },
  });
  const { autorun } = requireFrontend('mobx');
  const { CarsPageStore } = load('mobx-page-model/model/cars-page-store');
  const model = new CarsPageStore();
  await tick();
  assert.throws(() => {
    return Reflect.set(model, 'page', 99);
  }, /computed value/);
  const pages = [];
  const dispose = autorun(() => {
    return pages.push(model.page);
  });
  model.setPage(3);
  await tick();
  calls.length = 0;
  model.setFilters({ brand: 'Toyota' });
  await tick();
  assert.deepEqual(pages, [1, 3, 1]);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].page, 1);
  assert.deepEqual(
    model.cars.map((item) => {
      return item.id;
    }),
    ['car-1'],
  );
  dispose();
});

test('Jotai factory exposes read-only status atoms while its command still updates them', async () => {
  let resolve;
  const load = modelLoader({
    createCar: () => {
      return new Promise((done) => {
        resolve = done;
      });
    },
  });
  const model = load(
    'jotai-dynamic-models/features/create-car/model/store',
  ).createCreateCarModel();
  assert.equal('write' in model.isPendingAtom, false);
  assert.equal('write' in model.errorAtom, false);
  const observed = [];
  const stop = model.store.sub(model.isPendingAtom, () => {
    return observed.push(model.store.get(model.isPendingAtom));
  });
  const pending = model.store.set(model.createCarAtom, car);
  assert.equal(model.store.get(model.isPendingAtom), true);
  resolve(car);
  await pending;
  assert.deepEqual(observed, [true, false]);
  stop();
});

test('RxJS reader has no mutation API and preserves updates and unsubscribe', async () => {
  const load = modelLoader({
    createCar: async () => {
      throw new Error('Rejected');
    },
  });
  const model = load(
    'rxjs-dynamic-models/features/create-car/model/store',
  ).createCreateCarModel();
  for (const method of ['next', 'error', 'complete']) {
    assert.equal(method in model.state$, false);
  }
  const observed = [];
  const subscription = model.state$.subscribe((state) => {
    return observed.push(state.isPending);
  });
  await assert.rejects(model.runCreateCar(car), /Rejected/);
  assert.equal(model.state$.getValue().error, 'Rejected');
  assert.equal(model.state$.getValue().isPending, false);
  assert.deepEqual(observed, [false, true, true, false]);
  subscription.unsubscribe();
  await assert.rejects(model.runCreateCar(car), /Rejected/);
  assert.equal(observed.length, 4);
});

test('Reatom exposes derived status atoms and retains its async command', async () => {
  const load = modelLoader({
    createCar: async () => {
      return car;
    },
  });
  const model = load(
    'reatom-dynamic-models/features/create-car/model/store',
  ).createCreateCarModel();
  const { createCtx } = requireFrontend('@reatom/core');
  const ctx = createCtx();
  assert.equal(typeof model.pendingAtom, 'object');
  assert.equal(typeof model.errorAtom, 'object');
  assert.equal(await model.run(ctx, car), car);
  assert.equal(ctx.get(model.pendingAtom), 0);
});

test('Zustand loading model exposes selectors and commands without arbitrary status writes', async () => {
  const zustand = requireFrontend('zustand');
  let internal;
  const load = modelLoader(
    {
      getCars: async () => {
        return result;
      },
    },
    {
      zustand: {
        ...zustand,
        create: (...args) => {
          internal = zustand.create(...args);
          return internal;
        },
      },
    },
  );
  const useModel = load(
    'zustand-dynamic-models/entities/car/model/store',
  ).createCarsListStore();
  assert.equal('setState' in useModel, false);
  let fetchCars;
  function Probe() {
    // oxlint-disable-next-line react/globals -- Capture a selected command during this test's server render, without mounting an application.
    fetchCars = useModel((state) => {
      return state.fetchCars;
    });
    return null;
  }
  requireFrontend('react-dom/server').renderToStaticMarkup(
    requireFrontend('react').createElement(Probe),
  );
  const observed = [];
  const stop = internal.subscribe((state) => {
    return observed.push(state.isLoading);
  });
  await fetchCars(params);
  assert.deepEqual(observed, [true, false]);
  assert.deepEqual(internal.getState().cars, [car]);
  stop();
});

test('public model types forbid direct data mutation across every supported example', () => {
  function files(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      if (entry.name.includes('wrong-way')) {
        return [];
      }
      const file = path.join(dir, entry.name);
      return entry.isDirectory()
        ? files(file)
        : /\.tsx?$/.test(entry.name)
          ? [file]
          : [];
    });
  }
  const assertions = [];
  let count = 0;
  for (const file of files(path.join(root, 'src'))) {
    const ast = ts.createSourceFile(
      file,
      fs.readFileSync(file, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
    );
    for (const node of ast.statements) {
      if (
        !ts.isFunctionDeclaration(node) ||
        !node.name ||
        !node.modifiers?.some((m) => {
          return m.kind === ts.SyntaxKind.ExportKeyword;
        })
      ) {
        continue;
      }
      const name = node.name.text;
      if (
        !['useCarsList', 'usePreparationTasks', 'useFilterCars'].includes(name)
      ) {
        continue;
      }
      const specifier =
        '../' +
        path
          .relative(root, file)
          .replaceAll('\\', '/')
          .replace(/\.tsx?$/, '');
      const id = `model${count++}`;
      assertions.push(
        `declare const ${id}: ReturnType<typeof import('${specifier}').${name}>;`,
      );
      if (name === 'useCarsList') {
        assertions.push(
          `// @ts-expect-error Consumers must not mutate the backing collection.\n${id}.cars.reverse();`,
        );
        assertions.push(
          `// @ts-expect-error Consumers must not assign car fields.\n${id}.cars[0].brand = 'Changed';`,
        );
        assertions.push(`${id}.refetch();`);
      } else if (name === 'usePreparationTasks') {
        assertions.push(
          `// @ts-expect-error Consumers must not mutate the backing task collection.\n${id}.tasks.reverse();`,
        );
        assertions.push(
          `// @ts-expect-error Consumers must not assign task fields.\n${id}.tasks[0].title = 'Changed';`,
        );
      } else {
        assertions.push(
          `// @ts-expect-error Filters change through the setter.\n${id}.filters.brand = 'Changed';`,
        );
        assertions.push(
          `${id}.setFilters({ brand: 'Toyota' });\n${id}.resetFilters();`,
        );
      }
    }
  }
  assert.equal(count, 142, 'Cover all 71 list, 56 task, and 15 filter hooks.');
  assertions.push(`
    declare const page: import('../src/mobx-page-model/model/cars-page-store').CarsPageStore;
    // @ts-expect-error Child mutation must not bypass coordinated page commands.
    page.filterStore.setFilters({ brand: 'Changed' });
    // @ts-expect-error Computed public data has no setter.
    page.page = 3;
    page.setPage(3);
    page.setFilters({ brand: 'Toyota' });
    declare const effectorPage: ReturnType<typeof import('../src/effector-page-model/model/create-cars-page-model').createCarsPageModel>;
    // @ts-expect-error The reader cannot receive external reducer wiring.
    effectorPage.paginateModel.$page.on(effectorPage.paginateModel.pageChanged, () => ({page: 1, pageSize: 20}));
    effectorPage.paginateModel.pageChanged(2);
  `);
  const configPath = path.join(root, 'tsconfig.app.json');
  const config = ts.readConfigFile(configPath, (file) => {
    return ts.sys.readFile(file);
  }).config;
  const parsed = ts.parseJsonConfigFileContent(config, ts.sys, root);
  const virtualFile = path.join(root, 'tests', 'readonly-contract-check.ts');
  const virtualSource = assertions.join('\n');
  const host = ts.createCompilerHost(parsed.options);
  host.getCurrentDirectory = () => {
    return root;
  };
  const originalRead = host.readFile.bind(host);
  const originalExists = host.fileExists.bind(host);
  host.readFile = (file) => {
    return path.resolve(file) === virtualFile
      ? virtualSource
      : originalRead(file);
  };
  host.fileExists = (file) => {
    return path.resolve(file) === virtualFile || originalExists(file);
  };
  const program = ts.createProgram(
    [virtualFile],
    { ...parsed.options, noEmit: true },
    host,
  );
  const diagnostics = ts.getPreEmitDiagnostics(program);
  assert.equal(
    diagnostics.length,
    0,
    ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCanonicalFileName: (file) => {
        return file;
      },
      getCurrentDirectory: () => {
        return root;
      },
      getNewLine: () => {
        return '\n';
      },
    }),
  );
});
