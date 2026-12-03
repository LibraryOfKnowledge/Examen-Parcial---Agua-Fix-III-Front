import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/aguafix': {
        target: 'http://aguafix-iii.ddns.net',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/aguafix/, ''),
      },
    },
  },
});
