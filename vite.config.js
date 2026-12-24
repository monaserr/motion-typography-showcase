import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the built dist/ also works from a plain static folder
export default defineConfig({ plugins: [react()], base: './' });
