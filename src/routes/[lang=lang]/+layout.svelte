<script lang="ts">
	import { page } from '$app/state';
	import Footer from '#lib/components/Footer.svelte';
	import LangSwitcher from '#lib/components/LangSwitcher.svelte';
	import SelectText from '#lib/components/SelectText.svelte';
	import { href } from '#lib/href.ts';
	import { messages } from '#lib/i18n/index.ts';
	import type { LayoutProps } from './$types';

	let { children, params }: LayoutProps = $props();
	const lang = $derived(params.lang);
	const t = $derived(messages[lang]);
	const fullWidth = ['/[lang=lang]', '/[lang=lang]/projects', '/[lang=lang]/blog', '/[lang=lang]/about'];
	const sections = ['projects', 'blog', 'about'] as const;

	// The server sets this on page load; keep it right when switching without a reload.
	$effect(() => {
		document.documentElement.lang = lang;
	});
</script>

<a class="skip" href="#content">{t.skipToContent}</a>

<header>
	<a
		class="brand"
		href={href(lang)}
		aria-current={page.route.id === '/[lang=lang]' ? 'page' : undefined}
	>
		<SelectText text="PIBI" />
	</a>
	<nav class="sections" aria-label="PIBI">
		{#each sections as section (section)}
			<a
				href={href(lang, section)}
				aria-current={page.route.id?.startsWith(`/[lang=lang]/${section}`) ? 'page' : undefined}
			>
				<SelectText text={t.nav[section]} />
			</a>
		{/each}
	</nav>
	<LangSwitcher {lang} />
</header>

<main id="content" class={{ full: fullWidth.includes(page.route.id ?? '') }} tabindex="-1">
	{@render children()}
</main>

<Footer {lang} />

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 10;
		isolation: isolate;
		display: flex;
		align-items: stretch;
		background: var(--bar);
		color: var(--bar-text);
		font-size: 1.25rem;
		font-weight: 800;
	}
	/* Also reaches the links inside LangSwitcher. */
	header :global(a) {
		display: flex;
		align-items: center;
		height: 4.5rem;
		padding-inline: 1.25rem;
		color: inherit;
		text-decoration: none;
	}
	header :global(a:focus-visible) {
		outline-color: currentColor;
		outline-offset: -6px;
	}
	header .brand {
		font-size: 2.25rem;
		font-weight: 900;
	}
	.sections {
		display: flex;
		flex: 1;
	}
	/* Small screens: the sections get their own row. */
	@media (max-width: 40rem) {
		header {
			/* The first row scrolls away and the sections stay. */
			top: calc(var(--bar-stuck) - var(--bar-full));
			flex-wrap: wrap;
			justify-content: space-between;
			font-size: 1.125rem;
		}
		.sections {
			order: 1;
			flex-basis: 100%;
		}
		.sections a {
			flex: 1 0 auto;
			justify-content: center;
			height: 3.25rem;
			padding-inline: var(--space-s);
		}
	}
	main {
		flex: 1;
		width: 100%;
		max-width: var(--page-width);
		margin-inline: auto;
		padding: var(--space-m);
	}
	/* These pages lay themselves out, from edge to edge. */
	main.full {
		max-width: none;
		padding: 0;
	}
	main:focus {
		outline: none;
	}
	.skip:not(:focus) {
		position: absolute;
		clip-path: inset(50%);
		width: 1px;
		height: 1px;
		overflow: hidden;
	}
</style>
