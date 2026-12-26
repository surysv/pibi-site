<script lang="ts">
	import { href } from '#lib/href.ts';
	import { formatDate } from '#lib/i18n/index.ts';
	import type { Post } from '#lib/types.ts';

	let { posts }: { posts: Post[] } = $props();
</script>

<ul>
	{#each posts as post (post.slug)}
		<li>
			<a href={href(post.lang, 'blog', post.slug)}>{post.title}</a>
			<time class="muted" datetime={post.date}>{formatDate(post.date, post.lang)}</time>
			<p>{post.summary}</p>
		</li>
	{/each}
</ul>

<style>
	ul {
		padding: 0;
		list-style: none;
	}
	li {
		padding-block: var(--space-m);
		border-top: 1px solid var(--border);
	}
	time {
		margin-left: var(--space-s);
	}
	p {
		margin: 0;
	}
</style>
