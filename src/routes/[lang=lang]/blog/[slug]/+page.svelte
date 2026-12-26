<script lang="ts">
	import PageMeta from '#lib/components/PageMeta.svelte';
	import { formatDate, messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const t = $derived(messages[params.lang].post);
	const post = $derived(data.post);
</script>

<PageMeta title={post.title} description={post.summary} />

<article>
	<h1>{post.title}</h1>
	<p class="muted">
		{t.by}
		{data.author} · <time datetime={post.date}>{formatDate(post.date, params.lang)}</time>
	</p>
	<data.Body />
</article>

<style>
	article {
		max-width: var(--text-width);
	}
</style>
