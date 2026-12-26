import js from '@eslint/js';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import reactHooks from 'eslint-plugin-react-hooks';
import { reactRefresh } from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
	globalIgnores(['dist', '.flowbite-react']),
	{
		files: ['**/*.{ts,tsx}'],
		extends: [
			js.configs.recommended,
			tseslint.configs.recommended,
			reactHooks.configs.flat.recommended,
			reactRefresh.configs.vite(),
			prettierRecommended,
		],
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
		rules: {
			'react-refresh/only-export-components': 'warn',
			'@typescript-eslint/ban-ts-comment': 'off',
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
			'prettier/prettier': [
				'warn',
				{
					trailingComma: 'es5',
					arrowParens: 'avoid',
					bracketSpacing: true,
					endOfLine: 'lf',
					htmlWhitespaceSensitivity: 'css',
					insertPragma: false,
					singleAttributePerLine: false,
					bracketSameLine: false,
					jsxSingleQuote: false,
					printWidth: 120,
					proseWrap: 'preserve',
					quoteProps: 'as-needed',
					requirePragma: false,
					semi: true,
					singleQuote: true,
					tabWidth: 2,
					useTabs: true,
					plugins: ['@ianvs/prettier-plugin-sort-imports'],
					importOrder: [
						'^react$',
						'<BUILTIN_MODULES>',
						'<THIRD_PARTY_MODULES>',
						'^[.]',
						'<TYPES>^react$',
						'<TYPES>^(node:)',
						'<TYPES>',
						'<TYPES>^[.]',
						'<TYPES>^[@]',
					],
					importOrderCaseSensitive: true,
				},
			],
		},
	},
]);
