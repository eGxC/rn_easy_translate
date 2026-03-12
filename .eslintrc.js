module.exports = {
  root: true,
  extends: '@react-native',
  env: {
    jest: true,
  },
  overrides: [
    {
      files: ['**/*.test.ts', '**/*.test.tsx', '**/jest*.js', '**/__tests__/**'],
      env: {
        jest: true,
      },
    },
  ],
};
