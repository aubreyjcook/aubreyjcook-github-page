import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'IBM Plex Mono',
          'ui-monospace',
          'Cascadia Code',
          'Source Code Pro',
          'Consolas',
          'Menlo',
          'DejaVu Sans Mono',
          'monospace',
        ],
        mono: [
          'IBM Plex Mono',
          'ui-monospace',
          'Cascadia Code',
          'Source Code Pro',
          'Consolas',
          'Menlo',
          'DejaVu Sans Mono',
          'monospace',
        ],
        display: [
          'VT323',
          'IBM Plex Mono',
          'ui-monospace',
          'Consolas',
          'Menlo',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};

export default config;
