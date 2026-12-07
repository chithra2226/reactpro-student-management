import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for ReactPro Student Management System
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});
