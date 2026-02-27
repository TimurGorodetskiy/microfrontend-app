import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
    plugins: [
        react(),
        federation({
            name: 'host',
            remotes: {
                remote_app: 'http://localhost:3001/assets/remoteEntry.js',
            },
            shared: ['react', 'react-dom', '@apollo/client', 'graphql'],
        }),
    ],
    server:  { port: 3000 },
    preview: { port: 3000 },
    build: {
        target: 'esnext',
        minify: false,
        cssCodeSplit: false,
    },
})