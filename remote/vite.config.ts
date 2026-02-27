import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import federation from "@originjs/vite-plugin-federation";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(),
        federation({
            name: 'remote_app',
            filename: 'remoteEntry.js',
            exposes: {
                './Header': './src/components/Header',
                './Input': './src/components/Input',
                './Form': './src/components/Form',
                './Catalog': './src/components/Catalog',
            },
            shared: ['react', 'react-dom', '@apollo/client', 'graphql'],
        })],
    server: {port: 3001, cors: true},
    preview: {port: 3001, cors: true},
    build: {
        target: 'esnext',
        minify: false,
        cssCodeSplit: false,
    }
})
