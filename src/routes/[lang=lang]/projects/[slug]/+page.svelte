<script lang="ts">
	import PageMeta from '#lib/components/PageMeta.svelte';
	import { messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const t = $derived(messages[params.lang].project);
	const project = $derived(data.project);
</script>

<PageMeta title={project.title} description={project.summary} />

<article>
	<h1>{project.title}</h1>
	<p>{project.summary}</p>
	<p class="muted">
		{t.status[project.status]} · {t.builtBy}
		{data.members.join(', ')}
	</p>
	{#if project.website}
		<p><a href={project.website}>{t.website} ↗</a></p>
	{/if}
	{#if project.links?.length}
		<h2>{t.links}</h2>
		<ul>
			{#each project.links as link (link.url)}
				<li><a href={link.url}>{link.label}</a></li>
			{/each}
		</ul>
	{/if}
	<data.Body />
</article>

<style>
	article {
		max-width: var(--text-width);
	}
</style>
