// @ts-check
import { defineConfig } from 'astro/config';

// Cuando tengas el dominio final de Vercel, ponlo en `site`
// (se usa para las vistas previas al compartir en redes).
export default defineConfig({
  site: 'https://pyweekend19.vercel.app',
  trailingSlash: 'ignore',
});
