<script lang="ts">
	import { page } from '$app/state';
	import { href } from '#lib/href.ts';
	import { langNames, langs, langStorageKey, messages, type Lang } from '#lib/i18n/index.ts';

	let { lang }: { lang: Lang } = $props();

	// The current page's path without its language, so switching stays on the same page.
	const segments = $derived(
		page.url.pathname.split(`/${lang}/`).slice(1).join(`/${lang}/`).split('/').filter(Boolean)
	);

	function remember(choice: Lang) {
		try {
			localStorage.setItem(langStorageKey, choice);
		} catch {
			// Storage can be blocked; the link still works.
		}
	}
</script>

<nav aria-label={messages[lang].language}>
	{#each langs as option (option)}
		<a
			href={href(option, ...segments)}
			hreflang={option}
			lang={option}
			title={langNames[option]}
			aria-label={langNames[option]}
			aria-current={option === lang ? 'true' : undefined}
			onclick={() => remember(option)}>{option.toUpperCase()}</a
		>
	{/each}
</nav>

<style>
	nav {
		display: flex;
		gap: var(--space-s);
	}
	[aria-current] {
		color: var(--text);
		font-weight: bold;
		text-decoration: none;
	}
</style>
