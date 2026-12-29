import type { Highlight } from '#lib/types.ts';

/**
 * The slideshow of the home page, in this order. Each line shows a project or a post, by the name
 * of its folder; the title, the summary and the links come from there.
 *
 * Projects use their own photo and colour. Posts have none, so give them here a `photo` from
 * src/lib/assets/home/ and a `color`: blue, red, green or pink. Both also work for projects, to
 * show something else.
 */
export const highlights: Highlight[] = [
	{ show: 'projects/minecraft-server' },
	{ show: 'projects/example-with-website' },
	{ show: 'blog/example-post', photo: 'headphones.webp', color: 'blue' },
	{ show: 'projects/another-example' }
];
