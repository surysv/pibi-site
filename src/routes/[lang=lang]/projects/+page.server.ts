import { getMember, getProjects } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => ({
	projects: getProjects(params.lang).map((project) => ({
		...project,
		builders: project.members.map((id) => getMember(id)!.name)
	}))
});
