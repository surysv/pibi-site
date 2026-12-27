<script lang="ts">
	import '../app.css';
	import font from '#lib/assets/fonts/noto-sans.woff2';
	// Real files instead of text inside the page: search engines need an address.
	import icon from '#lib/assets/icon.png?url&no-inline';
	import iconPhone from '#lib/assets/icon-phone.png?url&no-inline';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={icon} type="image/png" sizes="192x192" />
	<link rel="apple-touch-icon" href={iconPhone} />
	<!-- Fetched early, so that the text does not change its look after appearing. -->
	<link rel="preload" href={font} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

{@render children()}
