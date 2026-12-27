import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		// Headings get an id, so that the contents list can link to them.
		mdsvex({ extensions: ['.md'], heading_ids: true }),
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Every page is prerendered into `build/`. The server shows 404.html for unknown URLs.
			adapter: adapter({ fallback: '404.html' }),
			// Every other page is found by following links from these.
			prerender: { entries: ['/', '/en/', '/es/'] }
		})
	]
});
