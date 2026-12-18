# Migration to ESM

This repository now runs as native ECMAScript modules (ESM) instead of CommonJS.

## Summary of changes

### `package.json`

- Added `"type": "module"`, so every `.js` file (source output and tool configs) is treated as ESM.
- `test` now runs `NODE_OPTIONS=--experimental-vm-modules jest`. Jest needs this flag to run ESM.
- `generate-barrels` now runs `scripts/add-barrel-extensions.js` after barrelsby (see below).

### Tool config files

`eslint.config.js`, `jest.config.js`, `lint-staged.config.js` and `.ncurc.js` changed from `require` / `module.exports` to `import` / `export default`.

### TypeScript

- `tsconfig.json`: turned on `isolatedModules`. ts-jest warns without it when the module setting is `nodenext`, and it suits ESM anyway.
- Relative imports now include the `.js` extension, which Node ESM requires (`moduleResolution: nodenext` checks this):
  - `src/index.ts`: `./lib` → `./lib/index.js`. ESM cannot import a folder.
  - `src/lib/index.ts` and `src/lib/foo-bar.spec.ts`: `./foo-bar` → `./foo-bar.js`.

### Jest

- Preset changed from `ts-jest` to `ts-jest/presets/default-esm`.
- Added a `moduleNameMapper` entry that strips `.js` from relative imports, so `./foo-bar.js` loads `./foo-bar.ts`.
- Expect the warning `ExperimentalWarning: VM Modules is an experimental feature` when tests run. It doesn't affect the results.

### ESLint

- `__dirname` became `import.meta.dirname`.
- Added `import/extensions: ['error', 'ignorePackages']`, so a relative import without an extension is now a lint error.
- Removed the `noUselessIndex` option from `import/no-useless-path-segments`. It flagged `./lib/index.js` as "should be `./lib`", which is invalid in ESM.
- The override for tool config files no longer sets `sourceType: 'commonjs'` or allows `require`. It now also covers `scripts/**/*.js`, and turns off `import/no-default-export` because these tools need a default export from their config.

### Barrel generation

barrelsby has no option to add file extensions. The new `scripts/add-barrel-extensions.js` runs after it and adds `.js` to every relative re-export in the generated `index.ts` files.

## Writing new code

- Always write relative imports with the `.js` extension, even though the source file is `.ts`: `import { x } from './x.js'`.
- Import a folder through its index file: `./lib/index.js`.
- Use `import.meta.dirname` / `import.meta.filename` instead of `__dirname` / `__filename`.
- Run `pnpm generate-barrels` rather than calling barrelsby directly.
