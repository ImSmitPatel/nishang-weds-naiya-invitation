import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base must be '/' so assets resolve correctly on nested routes like /en/amit-patel.
// Set VITE_BASE=./ only for a hash-routed build hosted in a sub-folder.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: { target: 'es2018', cssCodeSplit: false },
});
