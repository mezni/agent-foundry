module.exports = {
  env: {
    browser: true,
    es2022: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@eslint/js/recommended',
    'plugin:react/recommended',
  ],
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
  },
  plugins: [
    'react',
    '@eslint/js',
  ],
  rules: {
    'react/react-in-jsx-scope': 'off',
    'indent': ['error', 2],
    'react/jsx-filename-extension': [1, { 'allow-jsx': true }],
    'no-console': ['error', { allow: ['warn', 'error'] }],
  },
};
