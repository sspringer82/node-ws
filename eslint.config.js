import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import n from 'eslint-plugin-n';

export default defineConfig(
  { ignores: ['eslint.config.js'] },
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  n.configs['flat/recommended-module'],
  {
    languageOptions: { parserOptions: { projectService: true } },
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      'no-var': 'error',
      'n/prefer-node-protocol': 'error',
      'n/prefer-promises/fs': 'error',
      'n/prefer-promises/dns': 'error',
      // Import-Auflösung übernimmt TypeScript
      'n/no-missing-import': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      // Keine Hintertüren – auch nicht @ts-expect-error
      '@typescript-eslint/ban-ts-comment': ['error', {
        'ts-ignore': true,
        'ts-expect-error': true,
        'ts-nocheck': true,
      }],
      // Tests nicht abschalten, Code fixen
      'no-restricted-syntax': ['error', {
        selector: "CallExpression[callee.type='MemberExpression'][callee.property.name=/^(only|skip|todo)$/]",
        message: 'Keine .only/.skip/.todo in Tests. Behebe die Ursache im Code.',
      }],
      // test()/describe() aus node:test liefern Promises, die der Runner verwaltet
      '@typescript-eslint/no-floating-promises': ['error', {
        allowForKnownSafeCalls: [
          { from: 'package', package: 'node:test', name: ['test', 'it', 'describe', 'suite'] },
        ],
      }],
      'no-restricted-imports': ['error', {
        paths: [
          { name: 'request', message: 'Deprecated. Nutze das globale fetch().' },
          { name: 'axios', message: 'Nutze das globale fetch().' },
          { name: 'node-fetch', message: 'Nutze das globale fetch().' },
          { name: 'dotenv', message: 'Nutze node --env-file=.env.' },
          { name: 'dotenv/config', message: 'Nutze node --env-file=.env.' },
          { name: 'moment', message: 'Nutze Intl.DateTimeFormat.' },
          { name: 'body-parser', message: 'Nutze express.json().' },
          { name: 'uuid', message: 'Nutze crypto.randomUUID().' },
          { name: 'chalk', message: 'Nutze util.styleText() aus node:util.' },
          { name: 'glob', message: 'Nutze fs.glob() aus node:fs/promises.' },
          { name: 'lodash.clonedeep', message: 'Nutze structuredClone().' },
        ],
      }],
    },
  },
);
