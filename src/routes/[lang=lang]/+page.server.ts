import { getMembers, getPosts, getProjects } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => ({
	projects: getProjects(params.lang).filter((p) => p.featured),
	posts: getPosts(params.lang).slice(0, 3),
	members: getMembers()
});
