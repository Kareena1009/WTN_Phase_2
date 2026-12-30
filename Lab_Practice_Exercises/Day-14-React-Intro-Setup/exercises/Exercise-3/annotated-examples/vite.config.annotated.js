// defineConfig gives IDE autocompletion and type checking for Vite options
import { defineConfig } from 'vite';

// Official plugin that enables JSX compilation and React Fast Refresh (HMR)
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Register Vite plugins used during dev serving and Rollup production builds
  plugins: [react()],

  // Development server settings (applies when running `npm run dev`)
  server: {
    port: 5173, // Default local port -> http://localhost:5173
    open: false, // Set to true to auto-open the default browser on startup
  },

  // Optional production build tweaks (defaults to outputting into `dist/`)
  build: {
    outDir: 'dist',
  },
});
