import { error } from '@sveltejs/kit';
import { getMember, getNext, getPosts } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const posts = getPosts(params.lang);
	const post = posts.find((p) => p.slug === params.slug);
	if (!post) error(404);
	return { post, author: getMember(post.author)!.name, next: getNext(posts, post.slug) };
};
