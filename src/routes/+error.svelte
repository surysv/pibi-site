<script lang="ts">
	import { page } from '$app/state';
	import Frame from '#lib/components/Frame.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import Tower from '#lib/components/Tower.svelte';
	import { href } from '#lib/href.ts';
	import { langFromPath, messages } from '#lib/i18n/index.ts';

	// 404.html is shared by every language, so the language comes from the address.
	const lang = $derived(langFromPath(page.url.pathname));
	const t = $derived(messages[lang].error);
	const missing = $derived(page.status === 404);
</script>

<PageMeta title={String(page.status)} />

<Frame {lang} full>
	<div class="page">
		<div>
			<h1>{page.status}</h1>
			<p class="message">{missing ? t.notFound : t.other}</p>
			{#if missing}<p class="more">{t.notFoundText}</p>{/if}
			<a href={href(lang)}>{t.back}</a>
		</div>
		{#if missing}<Tower {lang} />{/if}
	</div>
</Frame>

<style>
	.page {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 17rem;
		gap: 3rem clamp(2rem, 6vw, 7rem);
		align-items: end;
		max-width: 74.5rem;
		padding: 2rem var(--page-side) 0;
	}
	.page > :first-child {
		align-self: start;
	}
	h1 {
		margin: 0 0 1rem;
		font-size: 1.125rem;
	}
	.message {
		margin: 0;
		font-size: clamp(2.5rem, 6.4vw, 6rem);
		font-weight: 900;
		line-height: 1.08;
		letter-spacing: -0.035em;
	}
	.more {
		margin: 1.5rem 0 1rem;
		font-size: 1.25rem;
	}
	a {
		color: inherit;
		font-size: 1.25rem;
		font-weight: 800;
		text-decoration-thickness: 3px;
		text-underline-offset: 0.2em;
	}
	a:hover {
		background: var(--text);
		color: var(--bg);
	}

	@media (max-width: 48rem) {
		.page {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
