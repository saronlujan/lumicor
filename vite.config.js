import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss({
      content: [
        './blocks/**/*.liquid',
        './layout/**/*.liquid',
        './sections/**/*.liquid',
        './snippets/**/*.liquid',
        './templates/**/*.liquid',
        './templates/**/*.json',
        './frontend/**/*.js'
      ]
    })
  ],
  build: {
    outDir: 'assets',
    emptyOutDir: false,
    watch: {
      // Ignora mudanças nos próprios arquivos de output para evitar loop
      exclude: ['assets/**']
    },
    rollupOptions: {
      input: {
        main: './frontend/entrypoints/main.js',
        styles: './frontend/entrypoints/main.css'
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]'
      }
    }
  }
})
