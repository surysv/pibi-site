<script lang="ts">
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PostList from '#lib/components/PostList.svelte';
	import { messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const title = $derived(messages[params.lang].nav.blog);
</script>

<PageMeta {title} />

<h1>{title}</h1>
<PostList posts={data.posts} />
