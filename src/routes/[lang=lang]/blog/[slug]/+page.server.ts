import { error } from '@sveltejs/kit';
import { getMember, getPosts } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const post = getPosts(params.lang).find((p) => p.slug === params.slug);
	if (!post) error(404);
	return { post, author: getMember(post.author)!.name };
};
