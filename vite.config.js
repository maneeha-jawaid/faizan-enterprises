import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    base: './',
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                about: resolve(__dirname, 'about.html'),
                bedsheets: resolve(__dirname, 'bedsheets.html'),
                contact: resolve(__dirname, 'contact.html'),
                pillowcases: resolve(__dirname, 'pillowcases.html'),
                slippers: resolve(__dirname, 'slippers.html'),
                towels: resolve(__dirname, 'towels.html'),
            },
        },
    },
});
