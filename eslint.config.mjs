import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: [
      '**/node_modules/**',
      '**/.next/**',
      '**/.netlify/**',
      '**/.vercel/**',
      '**/coverage/**',
      '**/public/**',
      '**/*.config.js',
      '**/*.config.ts',
    ],
  },
  {
    rules: {
      '@next/next/no-page-custom-font': 'off', // Poistetaan font-varoitus
    }
  },
  {
    files: ['optimize-images.js', 'netlify/functions/**/*.js'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  }
];

export default eslintConfig;
