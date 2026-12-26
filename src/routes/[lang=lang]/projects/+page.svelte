<script lang="ts">
	import PageMeta from '#lib/components/PageMeta.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const title = $derived(messages[params.lang].nav.projects);
</script>

<PageMeta {title} />

<h1>{title}</h1>
<ul class="grid">
	{#each data.projects as project (project.slug)}
		<li><ProjectCard {project} /></li>
	{/each}
</ul>
