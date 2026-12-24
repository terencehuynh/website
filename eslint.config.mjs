import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      'react/no-unescaped-entities': 'off',
      'react/prop-types': 'warn',
    },
  },
  globalIgnores(['.next/**', 'public/**', 'node_modules/**']),
])
