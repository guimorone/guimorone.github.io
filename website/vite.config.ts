import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import flowbiteReact from 'flowbite-react/plugin/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [react(), tailwindcss(), flowbiteReact()],
	resolve: {
		alias: {
			'~': path.resolve(import.meta.dirname, 'node_modules'),
			'@': path.resolve(import.meta.dirname, 'src'),
		},
	},
	build: { chunkSizeWarningLimit: 5000 },
});
