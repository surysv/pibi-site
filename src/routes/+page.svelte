<script lang="ts">
	// Sends visitors to their language. The links are the fallback without JavaScript.
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import { href } from '#lib/href.ts';
	import { langNames, langs, langStorageKey, messages, pickLang } from '#lib/i18n/index.ts';

	onMount(() => {
		let saved: string | null = null;
		try {
			saved = localStorage.getItem(langStorageKey);
		} catch {
			// Storage can be blocked; use the browser's languages.
		}
		goto(href(pickLang([saved ?? '', ...navigator.languages])), { replaceState: true });
	});
</script>

<PageMeta description={messages.en.tagline} />

<main>
	<h1>PIBI</h1>
	{#each langs as lang (lang)}
		<p><a href={href(lang)} hreflang={lang} {lang}>{langNames[lang]}</a></p>
	{/each}
</main>

<style>
	main {
		padding: var(--space-l);
	}
</style>
