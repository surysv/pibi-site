<!-- What browsers, search engines and shared links show about a page. -->
<script lang="ts">
	import { page } from '$app/state';
	import { defaultLang, langFromPath, langs } from '#lib/i18n/index.ts';

	interface Props {
		title?: string;
		description?: string;
		/** Image for shared links: see src/routes/previews. */
		preview?: string;
		/** Date of a post. */
		published?: string;
	}

	let { title, description, preview = 'pages/home', published }: Props = $props();

	const lang = $derived(langFromPath(page.url.pathname));
	// The address of the site is set once, in vite.config.ts.
	const address = $derived(page.url.origin + page.url.pathname);
	const inLang = (other: string) =>
		page.url.origin + page.url.pathname.replace(/^\/(\w+\/)?/, `/${other}/`);
	const image = $derived(`${page.url.origin}/previews/${lang}/${preview}.jpg`);
	const locales = { en: 'en_GB', es: 'es_ES' };
</script>

<svelte:head>
	<title>{title ? `${title} · PIBI` : 'PIBI'}</title>
	{#if description}<meta name="description" content={description} />{/if}

	{#if page.error}
		<meta name="robots" content="noindex" />
	{:else}
		<link rel="canonical" href={address} />
		{#each langs as other (other)}
			<link rel="alternate" hreflang={other} href={inLang(other)} />
		{/each}
		<link rel="alternate" hreflang="x-default" href={inLang(defaultLang)} />

		<meta property="og:site_name" content="PIBI" />
		<meta property="og:type" content={published ? 'article' : 'website'} />
		<meta property="og:title" content={title ?? 'PIBI'} />
		{#if description}<meta property="og:description" content={description} />{/if}
		<meta property="og:url" content={address} />
		<meta property="og:locale" content={locales[lang]} />
		<meta property="og:image" content={image} />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		{#if published}<meta property="article:published_time" content={published} />{/if}
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>
