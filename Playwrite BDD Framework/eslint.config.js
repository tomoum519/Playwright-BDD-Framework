const tsParser = require('@typescript-eslint/parser');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const prettierPlugin = require('eslint-plugin-prettier');

module.exports = [
  {
    // Files to lint
    files: ['**/*.ts'],

    // Files to ignore
    ignores: [
      'node_modules/**',
      '.features-gen/**',
      'allure-results/**',
      'allure-report/**',
      'playwright-report/**',
      'test-results/**',
      'dist/**',
    ],

    // Language options
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: 'module',
      },
    },

    // Plugins
    plugins: {
      '@typescript-eslint': tsPlugin,
      'prettier': prettierPlugin,
    },

    // Rules
    rules: {
      // ============================================
      // Prettier Integration
      // ============================================
      'prettier/prettier': 'error',

      // ============================================
      // TypeScript Rules
      // ============================================
      '@typescript-eslint/no-unused-vars': ['error', {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_'
      }],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-non-null-assertion': 'warn',

      // ============================================
      // General Best Practices
      // ============================================
      'no-console': 'off',                    // Allow console.log in tests
      'no-debugger': 'error',                 // No debugger statements
      'no-duplicate-imports': 'error',        // No duplicate imports
      'no-unused-expressions': 'error',       // No unused expressions
      'prefer-const': 'error',                // Use const when possible
      'eqeqeq': ['error', 'always'],          // Always use === and !==

      // ============================================
      // Playwright/Testing Rules
      // ============================================
      'require-await': 'off',                 // Allow async without await (common in Playwright)
    },
  },
];
