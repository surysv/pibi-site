import { error } from '@sveltejs/kit';
import { messages } from '#lib/i18n/index.ts';
import { getPosts, getProjects, getProjectPhotoPath } from '#lib/server/content.ts';
import { drawPreview } from '#lib/server/preview.ts';
import { slides } from '../../../../../content/home.ts';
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
		const [{ photo, color }] = slides;
		return { title: t.home.phrase.join(' '), color, photo: `src/lib/assets/home/${photo}` };
	}
	error(404);
}
