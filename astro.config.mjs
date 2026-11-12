// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    // Pré-otimiza o serviço de imagem "passthrough" no worker de dev.
    // Sem isso o Vite descobre a dependência tarde, recarrega e o worker
    // da Cloudflare quebra com "file does not exist ... deps_ssr".
    ssr: {
      optimizeDeps: {
        include: ['astro/assets/services/noop', 'astro/logger/console'],
      },
    },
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