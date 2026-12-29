import { error } from '@sveltejs/kit';
import { messages } from '#lib/i18n/index.ts';
import { getHighlights, getPosts, getProjects, getProjectPhotoPath } from '#lib/server/content.ts';
import { drawPreview } from '#lib/server/preview.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

/** The build finds these images through the links in PageMeta.svelte. */
export const GET: RequestHandler = async ({ params }) => {
	const image = await drawPreview(describe(params));
	return new Response(new Uint8Array(image), { headers: { 'content-type': 'image/jpeg' } });
};

function describe({ lang, kind, slug }: Parameters<RequestHandler>[0]['params']) {
	const t = messages[lang];
	if (kind === 'projects') {
		const project = getProjects(lang).find((p) => p.slug === slug);
		if (project) {
			return { title: project.title, color: project.color, photo: getProjectPhotoPath(slug) };
		}
	}
	if (kind === 'blog') {
		const post = getPosts(lang).find((p) => p.slug === slug);
		if (post) return { title: post.title, color: 'blue' as const };
	}
	if (kind === 'pages' && slug === 'home') {
		const first = getHighlights(lang).at(0);
		return { title: t.tagline, color: first?.color ?? 'blue', photo: first?.file };
	}
	error(404);
}
