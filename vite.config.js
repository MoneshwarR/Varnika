import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'uv-dtf-printing': resolve(__dirname, 'uv-dtf-printing-chennai/index.html'),
        'dtf-printing': resolve(__dirname, 'dtf-printing-chennai/index.html'),
        'laser-engraving': resolve(__dirname, 'laser-engraving-chennai/index.html'),
        'laser-cutting': resolve(__dirname, 'laser-cutting-chennai/index.html'),
        'lanyard-printing': resolve(__dirname, 'lanyard-printing-chennai/index.html'),
        'id-card-printing': resolve(__dirname, 'id-card-printing-chennai/index.html'),
        'corporate-gift-branding': resolve(__dirname, 'corporate-gift-branding-chennai/index.html'),
        'admin': resolve(__dirname, 'admin/index.html'),
      }
    }
  }
});
