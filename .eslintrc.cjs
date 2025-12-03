module.exports = {
    root: true,
    env: { browser: true, es2020: true },
    extends: [
      'eslint:recommended',
      'plugin:@typescript-eslint/recommended',
      'plugin:react-hooks/recommended',
    ],
    ignorePatterns: ["src/**/*.test.ts",'dist/**', '.eslintrc.cjs','jest.config.cjs', 'node_modules/**', 'coverage/**'],
    parser: '@typescript-eslint/parser',
    parserOptions: { "project": ["./tsconfig.json"] },
    plugins: ['react-refresh'],
    rules: {
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  }