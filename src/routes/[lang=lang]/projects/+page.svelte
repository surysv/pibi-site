<script lang="ts">
	import PageMeta from '#lib/components/PageMeta.svelte';
	import ProjectRows from '#lib/components/ProjectRows.svelte';
	import { messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const t = $derived(messages[params.lang]);
</script>

<PageMeta title={t.nav.projects} description={t.projectsIntro} />

<header>
	<h1>{t.nav.projects}</h1>
	<p>{t.projectsIntro}</p>
</header>

<ProjectRows projects={data.projects} lang={params.lang} />

<style>
	header {
		padding: 2rem var(--page-side);
	}
	h1 {
		margin: 0 0 0.5rem;
		font-size: 1.125rem;
	}
	p {
		margin: 0;
		font-size: clamp(1.625rem, 2.7vw, 2.75rem);
		font-weight: 800;
		line-height: 1.18;
		letter-spacing: -0.025em;
	}
</style>
