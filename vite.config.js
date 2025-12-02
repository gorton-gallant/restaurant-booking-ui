import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    tailwindcss(),
  ],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        entryFileNames: 'Restaurant-booking.js',

        // Set the name for any other JavaScript chunks created by code splitting.
        // This is necessary to prevent these from getting hashed names.
        chunkFileNames: 'Restaurant-booking-chunk.js',


        // Set the name for static assets like CSS.
        assetFileNames: (assetInfo) => {
          // You can use a function for more control.
          // In this case, we name the main CSS file and let other assets (like fonts or images)
          // keep their default hashed names.
          if (assetInfo.name.endsWith('.css')) {
            return 'Restaurant-booking.css';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  }
})
