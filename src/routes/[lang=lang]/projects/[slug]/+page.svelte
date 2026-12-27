<script lang="ts">
	import Facts from '#lib/components/Facts.svelte';
	import NextLink from '#lib/components/NextLink.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import Prose from '#lib/components/Prose.svelte';
	import TintedPhoto from '#lib/components/TintedPhoto.svelte';
	import { href } from '#lib/href.ts';
	import { messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const t = $derived(messages[params.lang].project);
	const project = $derived(data.project);
	const facts = $derived([
		{ label: t.statusLabel, values: [t.status[project.status]] },
		...(data.members.length ? [{ label: t.builtBy, values: data.members }] : [])
	]);
</script>

<PageMeta
	title={project.title}
	description={project.summary}
	preview="projects/{project.slug}"
/>

<!-- The key replays the selection when going from one project to the next. -->
{#key project.slug}
	<header>
		<TintedPhoto photo={project.photo} color={project.color} height="52svh" priority />
		<div class="column"><h1>{project.title}</h1></div>
	</header>
{/key}

<div class="column page">
	<div>
		<p class="summary">{project.summary}</p>
		<Prose Body={data.Body} />
	</div>
	<aside>
		<Facts {facts}>
			{#if project.links?.length || project.website}
				<ul>
					{#each project.links ?? [] as link (link.url)}
						<li><a href={link.url}>{link.label} ↗</a></li>
					{/each}
					{#if project.website}
						<li><a class="website" href={project.website}>{t.website} ↗</a></li>
					{/if}
				</ul>
			{/if}
		</Facts>
	</aside>
</div>

{#if data.next}
	<NextLink label={t.next} title={data.next.title} href={href(params.lang, 'projects', data.next.slug)} />
{/if}

<style>
	header {
		position: relative;
		isolation: isolate;
		display: flex;
		align-items: end;
		min-height: clamp(16rem, 52svh, 40rem);
	}
	.column {
		width: 100%;
		max-width: 74.5rem;
		padding-inline: var(--page-side);
	}
	header .column {
		padding-block: 2rem 1.25rem;
	}
	/* The title gets selected, as in the list of projects. */
	h1 {
		position: relative;
		width: fit-content;
		margin: 0 0 0 -0.09em;
		padding: 0 0.09em 0.1em;
		color: #fff;
		font-size: clamp(2.25rem, 6.4vw, 6.5rem);
		font-weight: 900;
		line-height: 1.05;
		letter-spacing: -0.03em;
		overflow-wrap: anywhere;
	}
	h1::after {
		content: '';
		position: absolute;
		inset: 0;
		background: #fff;
		mix-blend-mode: difference;
		animation: select 0.7s 0.25s cubic-bezier(0.3, 0.85, 0.25, 1) backwards;
	}
	@keyframes select {
		from {
			clip-path: inset(0 100% 0 0);
		}
		to {
			clip-path: inset(0);
		}
	}

	.page {
		display: grid;
		grid-template-columns: minmax(0, 42rem) 15rem;
		justify-content: space-between;
		gap: 2.5rem;
		padding-top: 2rem;
	}
	.summary {
		margin: 0 0 2.5rem;
		font-size: clamp(1.25rem, 1.9vw, 1.75rem);
		font-weight: 700;
		line-height: 1.35;
		letter-spacing: -0.01em;
	}
	ul {
		margin: 0.9rem 0 0;
		padding: 0;
		list-style: none;
	}
	li + li {
		margin-top: 0.6rem;
	}
	li a {
		color: inherit;
		font-weight: 800;
		text-decoration-thickness: 3px;
		text-underline-offset: 0.2em;
	}
	li .website {
		display: inline-block;
		padding: 0.35rem 0.9rem;
		background: var(--yellow);
		text-decoration: none;
	}
	li a:hover {
		background: var(--text);
		color: var(--bg);
	}

	@media (max-width: 48rem) {
		.page {
			grid-template-columns: minmax(0, 1fr);
		}
		aside {
			order: -1;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		h1::after {
			animation: none;
		}
	}
</style>
