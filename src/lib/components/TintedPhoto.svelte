<!--
	Fills its parent with a photo in one brand colour: a grey photo multiplied by the colour.
	A tiny blurred copy, which comes inside the page, shows until the real photo has loaded.
-->
<script lang="ts">
	import { untrack } from 'svelte';
	import type { Photo, PhotoColor } from '#lib/types.ts';

	interface Props {
		/** Without it, only the colour shows. */
		photo?: Photo;
		color: PhotoColor;
		/** About how tall it is shown, as a CSS length. Helps the browser choose a copy. */
		height: string;
		/** Waits until the photo is about to be seen. */
		lazy?: boolean;
		/** The main photo of the page, to be loaded before anything else. */
		priority?: boolean;
		/** Shows only the tiny copy for now. */
		wait?: boolean;
		/** Called when the photo has loaded, or failed to. */
		onready?: () => void;
	}

	let {
		photo,
		color,
		height,
		lazy = false,
		priority = false,
		wait = false,
		onready
	}: Props = $props();

	const picture = $derived(photo?.picture);
	/** The photo covers its parent, so in a tall and narrow place it is wider than the screen. */
	const sizes = $derived(
		picture && `max(100vw, calc(${height} * ${(picture.img.w / picture.img.h).toFixed(2)}))`
	);

	/** Hides the photo while it loads, to fade in later. Without JavaScript it is never hidden. */
	let loading = $state(false);

	function watch(img: HTMLImageElement) {
		const done = () => {
			// One that failed stays hidden, and the tiny copy stays in its place.
			loading = !img.naturalWidth;
			onready?.();
		};
		if (img.complete) return done();
		loading = true;
		img.addEventListener('load', done, { once: true });
		img.addEventListener('error', done, { once: true });
	}
</script>

<div class="tint" style:--color="var(--{color})">
	{#if photo && picture}
		<div class="grey">
			<div class="tiny" style:background-image="url({photo.tiny})"></div>
			{#if !wait}
				<picture>
					{#each Object.entries(picture.sources) as [format, srcset] (format)}
						<source {srcset} {sizes} type="image/{format}" />
					{/each}
					<img
						class={{ loading }}
						src={picture.img.src}
						width={picture.img.w}
						height={picture.img.h}
						alt=""
						draggable="false"
						loading={lazy ? 'lazy' : undefined}
						fetchpriority={priority ? 'high' : undefined}
						{@attach (img) => untrack(() => watch(img))}
					/>
				</picture>
			{/if}
		</div>
	{/if}
</div>

<style>
	.tint,
	.grey {
		position: absolute;
		inset: 0;
		isolation: isolate;
		overflow: hidden;
	}
	.tint {
		background: var(--color);
	}
	.grey {
		filter: grayscale(1) contrast(1.1) brightness(1.25);
		mix-blend-mode: multiply;
	}
	/* Larger than its place, because blurring fades the edges */
	.tiny {
		position: absolute;
		inset: -2rem;
		background: center / cover;
		filter: blur(0.75rem);
	}
	picture {
		display: contents;
	}
	img {
		position: relative;
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: opacity 0.35s;
	}
	img.loading {
		opacity: 0;
		transition: none;
	}
	@media (prefers-reduced-motion: reduce) {
		img {
			transition: none;
		}
	}
</style>
