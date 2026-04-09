import { defineConfig } from 'vite'

const repo = 'mausoleum-2.2-lanchyn'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? `/${repo}/` : '/',
  server: {
    host: true,
    port: 3000
  }
}))
