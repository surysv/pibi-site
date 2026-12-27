<!-- Fills its parent with a photo in one brand colour: a grey photo multiplied by the colour. -->
<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';
	import type { PhotoColor } from '#lib/types.ts';

	interface Props {
		/** Copies of the photo in several sizes and formats. Without them, only the colour shows. */
		photo?: Picture;
		color: PhotoColor;
		/** About how tall it is shown, as a CSS length. Helps the browser choose a copy. */
		height: string;
		/** Waits until the photo is about to be seen. */
		lazy?: boolean;
		/** The main photo of the page, to be loaded before anything else. */
		priority?: boolean;
	}

	let { photo, color, height, lazy = false, priority = false }: Props = $props();

	/** The photo covers its parent, so in a tall and narrow place it is wider than the screen. */
	const sizes = $derived(
		photo && `max(100vw, calc(${height} * ${(photo.img.w / photo.img.h).toFixed(2)}))`
	);
</script>

<div style:--color="var(--{color})">
	{#if photo}
		<picture>
			{#each Object.entries(photo.sources) as [format, srcset] (format)}
				<source {srcset} {sizes} type="image/{format}" />
			{/each}
			<img
				src={photo.img.src}
				width={photo.img.w}
				height={photo.img.h}
				alt=""
				draggable="false"
				loading={lazy ? 'lazy' : undefined}
				fetchpriority={priority ? 'high' : undefined}
			/>
		</picture>
	{/if}
</div>

<style>
	div {
		position: absolute;
		inset: 0;
		isolation: isolate;
		background: var(--color);
	}
	picture {
		display: contents;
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
