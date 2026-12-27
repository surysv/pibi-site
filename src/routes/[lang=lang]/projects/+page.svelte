<script lang="ts">
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PageTitle from '#lib/components/PageTitle.svelte';
	import ProjectRows from '#lib/components/ProjectRows.svelte';
	import { messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const t = $derived(messages[params.lang]);
</script>

<PageMeta title={t.nav.projects} description={t.projectsIntro} />

<PageTitle title={t.nav.projects} sentence={t.projectsIntro} />

<ProjectRows projects={data.projects} lang={params.lang} />
