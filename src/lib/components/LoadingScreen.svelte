<!-- The logo on white. Its two uses must look the same: see src/lib/loading.ts. -->
<script lang="ts">
	import logo from '#lib/assets/logo-trimmed.webp?url&no-inline';
	import { continueIntro, flyThrough, inline, introKey } from '#lib/loading.ts';

	interface Props {
		/** On the home page: hidden, unless the visitor comes from `/`. */
		intro?: boolean;
	}

	let { intro = false }: Props = $props();

	// The gap between the I and the B, in pixels of the logo. Its edges are under the letters.
	const gap = 'M485 253H499V288H541V374H499V386H485V374H443V288H485Z';
</script>

<svelte:head>
	{#if intro}
		{@html inline(continueIntro, introKey)}
	{:else}
		<link rel="preload" href={logo} as="image" />
	{/if}
</svelte:head>

<div class={['screen', { intro }]} aria-hidden={intro ? 'true' : undefined}>
	<div class="box">
		{#if intro}
			<!-- White all around, with a hole in the gap, and a piece that covers the hole at first -->
			<svg viewBox="0 0 989 639">
				<path fill-rule="evenodd" d="M-3000-3000H4000V4000H-3000Z{gap}" />
				<path class="plug" d={gap} />
			</svg>
			<img data-src={logo} alt="" width="989" height="639" decoding="sync" />
		{:else}
			<img src={logo} alt="PIBI" width="989" height="639" decoding="sync" />
		{/if}
	</div>
</div>
{#if intro}{@html inline(flyThrough)}{/if}

<style>
	.screen {
		position: fixed;
		inset: 0;
		z-index: 100;
		display: grid;
		place-content: center;
		grid-template-columns: clamp(16rem, 38%, 60rem);
		overflow: hidden;
		background: #fff;
	}
	.screen.intro {
		display: none;
		background: none;
		pointer-events: none;
	}
	:global(html.intro) .screen.intro {
		display: grid;
	}
	.box {
		position: relative;
		/* The center of the gap */
		transform-origin: 49.75% 51.8%;
	}
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
		fill: #fff;
	}
	img {
		position: relative;
		display: block;
		width: 100%;
	}
</style>
