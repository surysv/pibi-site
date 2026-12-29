<!--
	Slideshow of projects and posts: a wide photo with a title, a summary and links. What it shows
	is chosen in src/content/home.ts. Visitors change it with the arrows, by clicking on the photo,
	by swiping or with the keyboard.
-->
<script lang="ts">
	import { untrack } from 'svelte';
	import TintedPhoto from '#lib/components/TintedPhoto.svelte';
	import type { Photo, PhotoColor } from '#lib/types.ts';

	interface Slide {
		href: string;
		/** Whether it is a project or a post, in words. */
		label: string;
		title: string;
		summary: string;
		website?: string;
		photo?: Photo;
		color: PhotoColor;
	}
	interface Props {
		slides: Slide[];
		labels: { title: string; previous: string; next: string; more: string; website: string };
	}

	let { slides, labels }: Props = $props();

	const WIPE_MS = 550;

	let stage: HTMLElement;
	const photos: HTMLElement[] = $state([]);

	let current = $state(0);
	let previous = $state(-1);
	/** The photo showing at the edge near the mouse: step is -1 (left), 1 (right) or 0 (none). */
	let peek = $state({ step: 0, size: 0 });

	const several = $derived(slides.length > 1);
	const wrap = (i: number) => (i + slides.length) % slides.length;
	const peeking = $derived(peek.step ? wrap(current + peek.step) : -1);

	/**
	 * The photos that may load. One at a time, so that they do not compete: the first, the ones
	 * at both sides of it, and then the rest.
	 */
	const wanted = $state(untrack(() => slides.map((_, i) => i === 0)));
	function loadAnother() {
		const next = [1, slides.length - 1, ...slides.keys()].find((i) => wanted[i] === false);
		if (next !== undefined) wanted[next] = true;
	}

	let resting = 0;

	function go(step: number) {
		const size = peek.step === step ? peek.size : 0;
		previous = current;
		current = wrap(current + step);
		wanted[current] = wanted[wrap(current + step)] = true;
		peek = { step: 0, size: 0 };
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		resting = performance.now() + WIPE_MS;
		photos[current].animate([{ clipPath: clip(step, size) }, { clipPath: 'inset(0)' }], {
			duration: WIPE_MS,
			easing: 'cubic-bezier(0.7, 0, 0.2, 1)'
		});
	}

	/** Only shows the given number of pixels, at the left (-1) or right (1) edge. */
	function clip(step: number, size: number) {
		const hidden = `calc(100% - ${size}px)`;
		return step > 0 ? `inset(0 0 0 ${hidden})` : `inset(0 ${hidden} 0 0)`;
	}

	// The closer the mouse is to an edge, the more of the next photo shows there.
	function look(event: PointerEvent) {
		if (event.pointerType !== 'mouse' || !several || performance.now() < resting) return;
		const { left, width } = stage.getBoundingClientRect();
		const x = (event.clientX - left) / width - 0.5;
		const near = Math.max(0, (Math.abs(x) - 0.15) / 0.35);
		const free = !(event.target as Element).closest('.info a, .arrows');
		peek =
			near && free ? { step: Math.sign(x), size: near ** 2 * width * 0.16 } : { step: 0, size: 0 };
	}

	let startX = 0;
	let swiped = false;

	function press(event: PointerEvent) {
		startX = event.clientX;
		swiped = false;
	}
	function release(event: PointerEvent) {
		const moved = event.clientX - startX;
		if (!several || Math.abs(moved) < 40) return;
		swiped = true;
		go(moved < 0 ? 1 : -1);
	}
	/** A swipe that ends on a link or an arrow is not a click on it. */
	function filter(event: MouseEvent) {
		if (!swiped) return;
		swiped = false;
		event.preventDefault();
		event.stopPropagation();
	}
</script>

<section
	class="stage"
	aria-label={labels.title}
	bind:this={stage}
	onpointermove={look}
	onpointerleave={() => (peek = { step: 0, size: 0 })}
	onpointerdown={press}
	onpointerup={release}
	onclickcapture={filter}
>
	<div class="photos">
		{#each slides as slide, i (slide.href)}
			<div
				class={[
					'photo',
					{ current: i === current, previous: i === previous, peeking: i === peeking }
				]}
				style:clip-path={i === peeking ? clip(peek.step, peek.size) : undefined}
				bind:this={photos[i]}
			>
				<TintedPhoto
					photo={slide.photo}
					color={slide.color}
					height="85svh"
					wait={!wanted[i]}
					onready={loadAnother}
					priority={i === 0}
				/>
			</div>
		{/each}
	</div>

	{#if several}
		<!-- Extras for the mouse: the arrows do the same for everyone. -->
		<button class="half" tabindex="-1" aria-hidden="true" onclick={() => go(-1)}></button>
		<button class="half next" tabindex="-1" aria-hidden="true" onclick={() => go(1)}></button>
	{/if}

	<div class="column">
		<div class="infos" aria-live="polite">
			{#each slides as slide, i (slide.href)}
				<div class={['info', { current: i === current }]}>
					<p class="label">{slide.label}</p>
					<h2><a href={slide.href} draggable="false">{slide.title}</a></h2>
					<div class="text">
						<p>{slide.summary}</p>
						<p class="links">
							{#if slide.website}
								<a class="website" href={slide.website} draggable="false">{labels.website} ↗</a>
							{/if}
							<a href={slide.href} draggable="false">{labels.more} →</a>
						</p>
					</div>
				</div>
			{/each}
		</div>
		{#if several}
			<div class="arrows">
				<button aria-label={labels.previous} onclick={() => go(-1)}>←</button>
				<button aria-label={labels.next} onclick={() => go(1)}>→</button>
			</div>
		{/if}
	</div>
</section>

<style>
	.stage {
		position: relative;
		isolation: isolate;
		display: flex;
		align-items: end;
		/* Leaves a piece of the white page in sight, so that it is clear that there is more */
		min-height: max(26rem, calc(100svh - var(--bar-full) - 6rem));
		overflow: hidden;
		background: #000;
		color: #fff;
		touch-action: pan-y;
	}

	.photos {
		position: absolute;
		z-index: -1;
		inset: 0;
		isolation: isolate;
	}
	.photo {
		position: absolute;
		inset: 0;
		isolation: isolate;
		visibility: hidden;
	}
	.photo.previous {
		visibility: visible;
	}
	.photo.current {
		z-index: 1;
		visibility: visible;
	}
	.photo.peeking {
		z-index: 2;
		visibility: visible;
		transition: clip-path 0.12s linear;
	}

	/* From here to the title, nothing may have a z-index or opacity: the selection would stop
	   blending with the photo. */
	.column {
		position: relative;
		display: flex;
		align-items: end;
		gap: 1.5rem;
		width: 100%;
		padding: 3rem var(--page-side) 1.5rem;
		pointer-events: none;
	}
	.column :is(a, button, .text) {
		pointer-events: auto;
	}
	.infos {
		display: grid;
		flex: 1;
		align-items: end;
		max-width: 72rem;
	}
	/* All of them share one place, so nothing moves when they change. */
	.info {
		grid-area: 1 / 1;
		min-width: 0;
		visibility: hidden;
	}
	.info.current {
		visibility: visible;
	}
	.label {
		width: fit-content;
		margin: 0 0 0.75rem;
		padding: 0.1rem 0.5rem;
		background: #000;
		font-weight: 700;
	}
	h2 {
		position: relative;
		width: fit-content;
		margin: 0 0 1rem -0.09em;
		padding: 0 0.09em 0.1em;
		font-size: clamp(2.25rem, min(6.4vw, 11svh), 6.5rem);
		font-weight: 900;
		line-height: 1.05;
		letter-spacing: -0.03em;
		overflow-wrap: anywhere;
	}
	/* The title gets selected: see SelectText.svelte. */
	h2::after {
		content: '';
		position: absolute;
		inset: 0;
		background: #fff;
		mix-blend-mode: difference;
		pointer-events: none;
	}
	.current h2::after {
		animation: select 0.6s 0.2s cubic-bezier(0.3, 0.85, 0.25, 1) backwards;
	}
	@keyframes select {
		from {
			clip-path: inset(0 100% 0 0);
		}
		to {
			clip-path: inset(0);
		}
	}
	h2 a {
		color: inherit;
		text-decoration: none;
	}
	.text {
		width: fit-content;
		max-width: 40rem;
		padding: 0.8rem 1rem;
		background: #000;
	}
	.text p {
		margin: 0 0 0.6rem;
	}
	.text .links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.25rem;
		margin: 0;
	}
	.text a {
		color: inherit;
		font-weight: 800;
	}
	.text .website {
		padding: 0.25rem 0.75rem;
		background: var(--yellow);
		color: #000;
		text-decoration: none;
	}
	.stage :focus-visible {
		outline-color: #fff;
	}

	button {
		border: 0;
		cursor: pointer;
		-webkit-tap-highlight-color: transparent;
	}
	.arrows {
		display: flex;
		margin-left: auto;
		gap: 2px;
	}
	.arrows button {
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		background: #000;
		color: #fff;
		font: inherit;
		font-size: 1.25rem;
		font-weight: 700;
	}
	.arrows button:hover {
		background: #fff;
		color: #000;
	}
	.half {
		position: absolute;
		inset: 0 50% 0 0;
		padding: 0;
		background: none;
		cursor:
			url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' fill='none'%3E%3Cpath stroke='%23000' stroke-width='7' d='M28 16H6m9-9-9 9 9 9'/%3E%3Cpath stroke='%23fff' stroke-width='3' d='M27 16H6m8-8-8 8 8 8'/%3E%3C/svg%3E")
				16 16,
			w-resize;
	}
	.half.next {
		inset: 0 0 0 50%;
		cursor:
			url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' fill='none'%3E%3Cpath stroke='%23000' stroke-width='7' d='M4 16h22m-9-9 9 9-9 9'/%3E%3Cpath stroke='%23fff' stroke-width='3' d='M5 16h21m-8-8 8 8-8 8'/%3E%3C/svg%3E")
				16 16,
			e-resize;
	}

	@media (max-width: 40rem) {
		.arrows {
			margin-left: 0;
		}
		.column {
			flex-direction: column;
			align-items: stretch;
			gap: 1rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.current h2::after {
			animation: none;
		}
	}
</style>
