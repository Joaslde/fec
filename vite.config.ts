// FEC-Client/vite.config.ts

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path' // Doit être importé

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // CECI DIT À VITE COMMENT RÉGLER LE CHEMIN PENDANT LE RUNNING
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // ...
})