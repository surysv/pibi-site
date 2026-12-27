import { getMembers, getProjects } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => ({
	members: getMembers(),
	/** Summary of each project, by its address */
	summaries: Object.fromEntries(getProjects(params.lang).map((p) => [`projects/${p.slug}`, p.summary]))
});
