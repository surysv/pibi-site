import { getHighlights, getPosts, getProjects } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => ({
	highlights: getHighlights(params.lang).map(({ file, ...highlight }) => highlight),
	projects: getProjects(params.lang).slice(0, 3),
	posts: getPosts(params.lang).slice(0, 3)
});
