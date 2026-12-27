<!-- Fills its parent with a photo in one brand colour: a grey photo multiplied by the colour. -->
<script lang="ts">
	import type { PhotoColor } from '#lib/types.ts';

	interface Props {
		/** Without a photo, only the colour shows. */
		src?: string;
		color: PhotoColor;
		lazy?: boolean;
	}

	let { src, color, lazy = false }: Props = $props();
</script>

<div style:--color="var(--{color})">
	{#if src}<img {src} alt="" draggable="false" loading={lazy ? 'lazy' : undefined} />{/if}
</div>

<style>
	div {
		position: absolute;
		inset: 0;
		isolation: isolate;
		background: var(--color);
	}
	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: grayscale(1) contrast(1.1) brightness(1.25);
		mix-blend-mode: multiply;
	}
</style>
