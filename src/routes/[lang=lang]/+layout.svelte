<script lang="ts">
	import { page } from '$app/state';
	import LangSwitcher from '#lib/components/LangSwitcher.svelte';
	import { href } from '#lib/href.ts';
	import { messages } from '#lib/i18n/index.ts';
	import type { LayoutProps } from './$types';

	let { children, params }: LayoutProps = $props();
	const lang = $derived(params.lang);
	const t = $derived(messages[lang]);
	const sections = ['projects', 'blog', 'members'] as const;

	// The server sets this on page load; keep it right when switching without a reload.
	$effect(() => {
		document.documentElement.lang = lang;
	});
</script>

<a class="skip" href="#content">{t.skipToContent}</a>

<header>
	<a class="brand" href={href(lang)}>PIBI</a>
	<nav aria-label="PIBI">
		{#each sections as section (section)}
			<a
				href={href(lang, section)}
				aria-current={page.route.id?.startsWith(`/[lang=lang]/${section}`) ? 'page' : undefined}
				>{t.nav[section]}</a
			>
		{/each}
	</nav>
	<LangSwitcher {lang} />
</header>

<main id="content" tabindex="-1">
	{@render children()}
</main>

<footer class="muted">PIBI</footer>

<style>
	header,
	main,
	footer {
		max-width: var(--page-width);
		margin-inline: auto;
		padding: var(--space-m);
	}
	header,
	nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-m);
	}
	header nav {
		margin-right: auto;
	}
	main {
		min-height: 70vh;
	}
	main:focus {
		outline: none;
	}
	footer {
		margin-top: var(--space-xl);
	}
	.brand {
		color: var(--text);
		font-size: 1.5rem;
		font-weight: 900;
		text-decoration: none;
	}
	nav a[aria-current] {
		color: var(--text);
		font-weight: bold;
	}
	.skip:not(:focus) {
		position: absolute;
		clip-path: inset(50%);
		width: 1px;
		height: 1px;
		overflow: hidden;
	}
</style>
