import { error } from '@sveltejs/kit';
import { getMember, getProjects } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const project = getProjects(params.lang).find((p) => p.slug === params.slug);
	if (!project) error(404);
	return { project, members: project.members.map((id) => getMember(id)!.name) };
};
