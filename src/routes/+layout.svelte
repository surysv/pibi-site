<script lang="ts">
	import '../app.css';
	import font from '#lib/assets/fonts/noto-sans.woff2';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<!-- Fetched early, so that the text does not change its look after appearing. -->
	<link rel="preload" href={font} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

{@render children()}
