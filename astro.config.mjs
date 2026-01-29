import { defineConfig } from 'astro/config';

import alpinejs from "@astrojs/alpinejs";
import icon from "astro-icon";
import tailwind from "@astrojs/tailwind";

import node from "@astrojs/node";

export default defineConfig({
  image: {
    remotePatterns: [{
      protocol: 'https',
      hostname: '**.umanizales.edu.co',
    }],
  },
  server: {
    host: true,
    port: 4322,
  },
  integrations: [alpinejs(), icon(), tailwind()],
  base: process.env.NODE_ENV === 'production' ? '/oferta/' : '/',
  // base: '/oferta/',
  output: 'server',
  adapter: node({
    mode: 'standalone'
  }),
  build: {
    outDir: 'dist',
  },
  // site: 'https://portalweb.umanizales.edu.co/oferta/',
  prefetch: {
    defaultStrategy: 'tap'
  },
  //site: 'http://localhost:4325'
});