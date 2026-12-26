import { getProjects } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => ({ projects: getProjects(params.lang) });
