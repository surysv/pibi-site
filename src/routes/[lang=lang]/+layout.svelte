<script lang="ts">
	import { page } from '$app/state';
	import Frame from '#lib/components/Frame.svelte';
	import type { LayoutProps } from './$types';

	let { children, params }: LayoutProps = $props();
	/** These pages lay themselves out, from edge to edge. */
	const fullWidth = [
		'/[lang=lang]',
		'/[lang=lang]/projects',
		'/[lang=lang]/projects/[slug]',
		'/[lang=lang]/blog',
		'/[lang=lang]/blog/[slug]',
		'/[lang=lang]/about'
	];
</script>

<Frame lang={params.lang} full={fullWidth.includes(page.route.id ?? '')}>
	{@render children()}
</Frame>
