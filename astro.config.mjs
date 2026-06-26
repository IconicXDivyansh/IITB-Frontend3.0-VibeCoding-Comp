// @ts-check
import { defineConfig, fontProviders, svgoOptimizer } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  experimental: {
    svgOptimizer: svgoOptimizer({
      multipass: true,
      plugins: [
        'preset-default',
        'removeXMLNS',
      ],
    }),
  },

  markdown: {
    processor: satteri({
      directive: true,
      math: true,
      headingAttributes: true,
    }),
  },

  integrations: [sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },

  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-inter",
      provider: fontProviders.fontsource(),
      weights: [400, 500, 600, 700],
      styles: ["normal"],
    },
    {
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      provider: fontProviders.fontsource(),
      fallbacks: ["monospace"],
    },
  ],
});