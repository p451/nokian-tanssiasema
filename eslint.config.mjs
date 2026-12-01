import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      '**/node_modules/**',
      '**/.next/**',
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
    files: ['optimize-images.js'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  }
];

export default eslintConfig;
