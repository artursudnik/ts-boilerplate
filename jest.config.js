/** @type {import('ts-jest').JestConfigWithTsJest} */
export default {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',
  testMatch: ['<rootDir>/src/**/*.spec.ts'],
  passWithNoTests: true,
  moduleNameMapper: {
    // Map ESM-style `.js` import specifiers back to their `.ts` sources.
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
};
