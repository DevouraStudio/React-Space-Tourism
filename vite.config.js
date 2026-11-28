import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import million from "million/compiler";
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), million.vite({ auto: true })],
})
