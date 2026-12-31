import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH lets the same build work at a domain root (Vercel, Netlify: "/")
// and in a subfolder (GitHub Pages: "/<repo-name>/"). See the deploy workflow.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
});
