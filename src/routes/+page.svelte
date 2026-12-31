<script lang="ts">
	// Sends visitors to their language. What they see meanwhile is the loading screen.
	import LoadingScreen from '#lib/components/LoadingScreen.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import { href } from '#lib/href.ts';
	import { defaultLang, langNames, langs, langStorageKey, messages } from '#lib/i18n/index.ts';
	import { inline, introKey, openSite } from '#lib/loading.ts';

	const addresses = Object.fromEntries(langs.map((lang) => [lang, href(lang)]));
</script>

<PageMeta description={messages.en.tagline} />

<LoadingScreen />
{@html inline(openSite, addresses, defaultLang, langStorageKey, introKey)}
<noscript>
	<p>
		{#each langs as lang (lang)}
			<a href={href(lang)} hreflang={lang} {lang}>{langNames[lang]}</a>
		{/each}
	</p>
</noscript>

<style>
	/* The home page has a scroll bar. Without this, the logo would jump when it opens. */
	:global(html) {
		scrollbar-gutter: stable;
	}
	p {
		position: fixed;
		inset: auto 0 15%;
		z-index: 101;
		display: flex;
		justify-content: center;
		gap: var(--space-l);
		margin: 0;
	}
</style>
