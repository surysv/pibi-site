<script lang="ts">
	import Contents from '#lib/components/Contents.svelte';
	import Facts from '#lib/components/Facts.svelte';
	import NextLink from '#lib/components/NextLink.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import Prose from '#lib/components/Prose.svelte';
	import { href } from '#lib/href.ts';
	import { formatDate, formatMinutes, messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const lang = $derived(params.lang);
	const t = $derived(messages[lang]);
	const post = $derived(data.post);
	/** A contents list with a single entry would be of no use. */
	const hasContents = $derived(post.sections.length > 1);
	const facts = $derived([
		{ label: t.post.writtenBy, values: [data.author] },
		{ label: t.post.date, values: [formatDate(post.date, lang)] },
		{ label: t.post.readingTime, values: [formatMinutes(post.minutes, lang)] }
	]);
</script>

<PageMeta
	title={post.title}
	description={post.summary}
	preview="blog/{post.slug}"
	published={post.date}
/>

<!-- The key starts the contents list again when going from one post to the next. -->
{#key `${lang}/${post.slug}`}
	<article class={{ contents: hasContents }}>
		<header>
			<p class="kind">{t.nav.blog}</p>
			<h1>{post.title}</h1>
			<p class="summary">{post.summary}</p>
		</header>
		<div class="side">
			{#if hasContents}<Contents label={t.home.contents} sections={post.sections} />{/if}
			<div class="facts"><Facts {facts} /></div>
		</div>
		<div class="text"><Prose Body={data.Body} /></div>
	</article>
{/key}

{#if data.next}
	<NextLink label={t.post.next} title={data.next.title} href={href(lang, 'blog', data.next.slug)} />
{/if}

<style>
	/* The same columns as ContentsLayout.svelte */
	article {
		display: grid;
		grid-template-columns: 13rem minmax(0, 52rem);
		grid-template-rows: auto 1fr;
		column-gap: clamp(2rem, 6vw, 7rem);
		padding: 2rem var(--page-side) 0;
	}
	header,
	.text {
		grid-column: 2;
	}
	.side {
		grid-column: 1;
		grid-row: 1 / span 2;
		position: sticky;
		top: calc(var(--bar-stuck) + 2rem);
		align-self: start;
	}
	.contents .facts {
		margin-top: 1.75rem;
		padding-top: 1rem;
		border-top: 2px solid var(--border);
	}

	.kind {
		margin: 0;
		font-size: 1.125rem;
		font-weight: 800;
	}
	h1 {
		margin: 0;
		font-size: clamp(2.25rem, 4.6vw, 4.5rem);
		font-weight: 900;
		line-height: 1.05;
		letter-spacing: -0.035em;
		overflow-wrap: break-word;
	}
	.summary {
		max-width: 42rem;
		margin: 1rem 0 2.25rem;
		font-size: clamp(1.25rem, 1.9vw, 1.75rem);
		font-weight: 700;
		line-height: 1.35;
		letter-spacing: -0.01em;
	}

	/* Title, facts, contents strip and text, one under another */
	@media (max-width: 48rem) {
		article {
			display: flex;
			flex-direction: column;
			padding: 2rem 0 0;
		}
		.contents {
			--contents-strip: 3rem;
		}
		header,
		.facts,
		.text {
			padding-inline: var(--page-side);
		}
		.summary {
			margin-bottom: 1.5rem;
		}
		.side {
			/* Lets the strip stay under the top bar along the whole text. */
			display: contents;
		}
		.contents .facts {
			margin: 0;
			padding-top: 0;
			border: 0;
		}
		.facts {
			order: 1;
		}
		.side > :global(nav) {
			order: 2;
			align-self: stretch;
			flex: none;
			margin-top: 1.75rem;
		}
		.text {
			order: 3;
			padding-top: 2rem;
		}
	}
</style>
