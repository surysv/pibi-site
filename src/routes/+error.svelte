<script lang="ts">
	import { page } from '$app/state';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import { href } from '#lib/href.ts';
	import { langFromPath, messages } from '#lib/i18n/index.ts';

	const lang = $derived(langFromPath(page.url.pathname));
	const t = $derived(messages[lang].error);

	// 404.html is shared by every language, so it cannot know this in advance.
	$effect(() => {
		document.documentElement.lang = lang;
	});
</script>

<PageMeta title={String(page.status)} />

<main>
	<h1>{page.status}</h1>
	<p>{page.status === 404 ? t.notFound : t.other}</p>
	<p><a href={href(lang)}>{t.back}</a></p>
</main>

<style>
	main {
		padding: var(--space-l);
	}
</style>
