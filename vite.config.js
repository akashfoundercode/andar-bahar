
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,       // Local IP (Network URL) expose karega (0.0.0.0)
    port: 3000,       // Apna custom port (ya 5173 rehne dein)
    strictPort: true, // Port busy ho to doosra port auto-pick nahi karega (optional)
  },
})
