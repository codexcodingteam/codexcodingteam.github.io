// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://teamcodex.dev',
  trailingSlash: 'always', // Enforces trailing slashes in dev to match GitHub Pages
  vite: {
    plugins: [tailwindcss()]
  },
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-inter",
      provider: fontProviders.google(),
      weights: ["400 500 700"],
      styles: ["normal"],
    },
    {
      name: "DM Sans",
      cssVariable: "--font-dm-sans",
      provider: fontProviders.google(),
      weights: ["400 500 700"],
      styles: ["normal"],
    },
  ],
});
