import { error } from '@sveltejs/kit';
import { getMember, getNext, getProjects } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const projects = getProjects(params.lang);
	const project = projects.find((p) => p.slug === params.slug);
	if (!project) error(404);
	return {
		project,
		members: project.members.map((id) => getMember(id)!.name),
		next: getNext(projects, project.slug)
	};
};
