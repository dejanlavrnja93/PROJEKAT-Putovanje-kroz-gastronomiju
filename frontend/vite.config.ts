import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    root: 'app',
    build: {
        outDir: '../dist',
        emptyOutDir: true,
        rollupOptions: {
            input: {
                home: fileURLToPath(new URL('./app/index.html', import.meta.url)),
                login: fileURLToPath(new URL('./app/users/pages/login/login.html', import.meta.url)),
                myTours: fileURLToPath(new URL('./app/tours/pages/my-tours/my-tours.html', import.meta.url)),
                createTour: fileURLToPath(new URL('./app/tours/pages/create-tour/create-tour.html', import.meta.url)),
                editTour: fileURLToPath(new URL('./app/tours/pages/edit-tour/edit-tour.html', import.meta.url))
            }
        }
    }
});