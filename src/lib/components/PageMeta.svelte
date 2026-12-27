<!-- What browsers, search engines and shared links show about a page. -->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { href, segmentsOf } from '#lib/href.ts';
	import { defaultLang, langFromPath, langs, type Lang } from '#lib/i18n/index.ts';
	import { listed } from '#lib/site.ts';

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
	const full = (path: string) => new URL(path, page.url.href).href;
	const address = $derived(full(page.url.pathname));
	const inLang = (other: Lang) => full(href(other, ...segmentsOf(page.url.pathname, lang)));
	const image = $derived(full(resolve(`/previews/${lang}/${preview}.jpg` as '/')));
	const locales = { en: 'en_GB', es: 'es_ES' };
</script>

<svelte:head>
	<title>{title ? `${title} · PIBI` : 'PIBI'}</title>
	{#if description}<meta name="description" content={description} />{/if}

	{#if page.error || !listed}<meta name="robots" content="noindex" />{/if}
	{#if !page.error}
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
