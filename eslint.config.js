import eslint from '@eslint/js';
import prettier from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import-x';
import prettierPlugin from 'eslint-plugin-prettier';
import globals from 'globals';
import tsEslint from 'typescript-eslint';

export default [
  {
    ignores: ['dist/**/*'],
  },
  eslint.configs.recommended,
  ...tsEslint.configs.recommended,
  prettier,
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    plugins: {
      import: importPlugin,
      prettier: prettierPlugin,
    },
    languageOptions: {
      parser: tsEslint.parser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
        sourceType: 'module',
      },
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
    settings: {
      'import/resolver': {
        typescript: true,
        node: true,
      },
    },
    rules: {
      'prettier/prettier': 'error',
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/use-unknown-in-catch-callback-variable': 'error',
      '@typescript-eslint/no-unsafe-return': 'error',
      '@typescript-eslint/no-unsafe-assignment': 'error',
      'import/order': [
        'error',
        {
          named: true,
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
          'newlines-between': 'never',
        },
      ],
      'import/newline-after-import': 'error',
      'import/first': 'error',
      'import/extensions': ['error', 'ignorePackages'],
      'import/no-absolute-path': 'error',
      'import/no-default-export': 'error',
      'import/no-deprecated': 'error',
      'import/no-empty-named-blocks': 'error',
      // `noUselessIndex` is intentionally off: ESM cannot import a directory, so `./lib/index.js` is required.
      'import/no-useless-path-segments': 'error',
    },
  },
  {
    // Tool configs and scripts: not part of the TS project, so lint them without type information.
    files: ['*.js', 'scripts/**/*.js'],
    ...tsEslint.configs.disableTypeChecked,
    rules: {
      ...tsEslint.configs.disableTypeChecked.rules,
      // Tools such as eslint, jest and lint-staged require a default export from their config files.
      'import/no-default-export': 'off',
    },
  },
];
