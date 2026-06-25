import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración mínima de Vite — usa el plugin oficial de React
// para habilitar JSX y Fast Refresh durante el desarrollo.
export default defineConfig({
  plugins: [react()],
})
