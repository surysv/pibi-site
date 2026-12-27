import { getMember, getPosts } from '#lib/server/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => ({
	posts: getPosts(params.lang).map((post) => ({
		...post,
		authorName: getMember(post.author)!.name
	}))
});
