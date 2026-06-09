import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Configuración mínima de Vite:
// - plugin oficial de Vue para los archivos .vue
// - proxy para que las llamadas `fetch('/api/...')` durante el dev
//   lleguen al BFF (http://localhost:4000) sin problemas de CORS.
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
});
