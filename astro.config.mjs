// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  adapter: cloudflare({
    mode: 'hybrid',
    imageService: 'passthrough',
  }),

  site: 'https://rogerweb.com.br',

  // As rotas POST (/api/contato e /api/contato/orcamento) validam Origin e
  // Turnstile no próprio handler. O check global do Astro responde 403 antes
  // de consumir o body, o que derruba a conexão do Worker.
  security: {
    checkOrigin: false,
  },
});