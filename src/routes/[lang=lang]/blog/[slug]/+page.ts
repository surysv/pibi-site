import type { Component } from 'svelte';
import type { PageLoad } from './$types';

const bodies = import.meta.glob<Component>('/src/content/posts/*/*.md', { import: 'default' });

export const load: PageLoad = async ({ params, data }) => ({
	...data,
	Body: await bodies[`/src/content/posts/${params.slug}/${params.lang}.md`]()
});
