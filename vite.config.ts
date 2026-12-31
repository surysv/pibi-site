import adapter from '@sveltejs/adapter-static';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig, loadEnv, type Plugin } from 'vite';

/**
 * Images inside posts and projects. The text is 672 px wide, so 1344 is enough for sharp
 * screens; without this, a large photo would be sent at its full size. GIFs are kept as they
 * are, because converting them would stop their animation.
 */
const textImages: Plugin = {
	name: 'text-images',
	enforce: 'pre',
	async resolveId(source, importer, options) {
		if (!importer?.split('?')[0].endsWith('.md') || !source.endsWith('?enhanced')) return;
		const file = source.replace('?enhanced', '');
		const settings = { ...options, skipSelf: true };
		if (!file.endsWith('.gif')) {
			return this.resolve(`${file}?enhanced&w=640;1344&format=avif;webp`, importer, settings);
		}
		const gif = await this.resolve(file, importer, settings);
		return gif && `${gif.id}?unchanged`;
	},
	async load(id) {
		if (!id.endsWith('.gif?unchanged')) return;
		const file = id.replace('?unchanged', '');
		// Every GIF starts with its size.
		const start = new DataView(Uint8Array.from(await this.fs.readFile(file)).buffer);
		const [w, h] = [start.getUint16(6, true), start.getUint16(8, true)];
		// Imported without any options, or the image tool would convert it.
		return `import src from ${JSON.stringify(file)};
			export default { sources: {}, img: { src, w: ${w}, h: ${h} } };`;
	}
};

/**
 * The address of the site, for shared links and search engines. GitHub Pages gives its own when
 * it publishes (.github/workflows/publish.yml); everywhere else these defaults are used.
 */
const { SITE_ORIGIN = 'https://pibi.dev', SITE_BASE = '' } = loadEnv('', '.', 'SITE_');

export default defineConfig({
	plugins: [
		textImages,
		enhancedImages(),
		// Headings get an id, so that the contents list can link to them. Links get the base.
		mdsvex({ extensions: ['.md'], heading_ids: true, links: { base: { import: 'resolve', from: '$app/paths' } } }),
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// The base is the folder the site is in, such as /pibi-site, or nothing.
			paths: { origin: SITE_ORIGIN, base: SITE_BASE as '' | `/${string}` },
			// Every page is prerendered into `build/`. The server shows 404.html for unknown URLs.
			adapter: adapter({ fallback: '404.html' }),
			// Small styles go inside the page, so that the loading screen (src/routes/+page.svelte)
			// appears without waiting for any other file.
			inlineStyleThreshold: 4096,
			// Every other page is found by following links from these.
			prerender: { entries: ['*', '/en/', '/es/'] }
		})
	]
});
