import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      'no-unused-vars': ['error', { ignoreRestSiblings: true }],
      'prefer-const': 'error',
      'no-var': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: "VariableDeclaration[kind='let']",
          message:
            'Use const. Derive values, extract a function, or use useState/useRef in components; hold module state in a const object.',
        },
        {
          selector: 'FunctionDeclaration',
          message: 'Use an arrow function: const name = () => {}.',
        },
        {
          selector: ':not(MethodDefinition) > FunctionExpression',
          message: 'Use an arrow function.',
        },
      ],
      'prefer-arrow-callback': 'error',
    },
  },
])
