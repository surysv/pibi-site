<!--
	Full-screen photos with a selected phrase. While the visitor scrolls, the photo stays in
	place and the selection grows over it until it becomes the white page below.

	The selection turns the photo into its negative, as in the logo: see SelectText.svelte.
-->
<script lang="ts">
	import { untrack } from 'svelte';
	import TintedPhoto from '#lib/components/TintedPhoto.svelte';
	import type { Photo, PhotoColor } from '#lib/types.ts';

	interface Props {
		slides: { photo: Photo; color: PhotoColor }[];
		/** One string per line. */
		phrase: string[];
		labels: { previous: string; next: string; down: string };
		/** Where the down arrow leads. */
		target: string;
	}
	interface Box {
		left: number;
		right: number;
		top: number;
		bottom: number;
	}

	let { slides, phrase, labels, target }: Props = $props();

	const LETTER_MS = 28;
	const WIPE_MS = 550;

	let track: HTMLElement;
	let stage: HTMLElement;
	let heading: HTMLElement;
	const photos: HTMLElement[] = $state([]);

	let current = $state(0);
	let previous = $state(-1);
	/** The photo showing at the edge near the mouse: step is -1 (left), 1 (right) or 0 (none). */
	let peek = $state({ step: 0, size: 0 });
	/** 0: the hero as it opens. 1: a white page. */
	let progress = $state(0);
	let width = $state(0);
	let height = $state(0);
	/** One box per letter, and how many are selected so far. */
	let letters: Box[] = $state([]);
	let selected = $state(0);

	const wrap = (i: number) => (i + slides.length) % slides.length;
	const clamp = (x: number) => Math.min(1, Math.max(0, x));
	const mix = (a: number, b: number, x: number) => a + (b - a) * x;
	/** How far x has got between two points, with a soft start and end. */
	const phase = (x: number, from: number, to: number) => {
		const t = clamp((x - from) / (to - from));
		return t * t * (3 - 2 * t);
	};
	/**
	 * The photos that may load. One at a time, so that they do not compete: the first, the ones
	 * at both sides of it, and then the rest.
	 */
	const wanted = $state(untrack(() => slides.map((_, i) => i === 0)));
	function loadAnother() {
		const next = [1, slides.length - 1, ...slides.keys()].find((i) => wanted[i] === false);
		if (next !== undefined) wanted[next] = true;
	}

	const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

	const peeking = $derived(peek.step ? wrap(current + peek.step) : -1);
	const started = $derived(progress > 0.03);
	const lines = $derived(toLines(started ? letters : letters.slice(0, selected)));
	const boxes = $derived(grow(lines, clamp(progress / 0.6)));
	const caret = $derived(lines.at(-1));

	/** Joins the letters of each line into one box. */
	function toLines(list: Box[]): Box[] {
		const out: Box[] = [];
		for (const box of list) {
			const line = out.at(-1);
			if (line && Math.abs(line.top - box.top) < 2) line.right = box.right;
			else out.push({ ...box });
		}
		return out;
	}

	/** The selected lines join, reach the edges, and then open up and down. */
	function grow(from: Box[], x: number): Box[] {
		if (!x) return from;
		const join = phase(x, 0, 0.2);
		const widen = phase(x, 0, 0.45);
		const open = phase(x, 0.1, 1);
		return from.map((line, i) => {
			const above = from[i - 1];
			const below = from[i + 1];
			return {
				left: mix(line.left, 0, widen),
				right: mix(line.right, width, widen),
				top: above ? mix(line.top, (above.bottom + line.top) / 2, join) : mix(line.top, 0, open),
				// The extra pixel hides the seam between lines.
				bottom: below
					? mix(line.bottom, (line.bottom + below.top) / 2 + 1, join)
					: mix(line.bottom, height, open)
			};
		});
	}

	function measure() {
		const origin = stage.getBoundingClientRect();
		const range = document.createRange();
		const size = parseFloat(getComputedStyle(heading).fontSize);
		const edge = size * 0.09;
		width = stage.clientWidth;
		height = stage.clientHeight;
		letters = [...heading.children].flatMap((line) => {
			const text = line.firstChild as Text;
			return Array.from({ length: text.length }, (_, i) => {
				range.setStart(text, i);
				range.setEnd(text, i + 1);
				const box = range.getBoundingClientRect();
				const middle = box.top - origin.top + box.height / 2;
				return {
					left: box.left - origin.left - edge,
					right: box.right - origin.left + (box.width ? edge : 0),
					top: middle - size * 0.45,
					// Lower than it is high, to cover the tails of letters like q
					bottom: middle + size * 0.64
				};
			}).filter((box) => box.right - box.left > edge * 1.5);
		});
	}

	function follow() {
		const pinnedAt = parseFloat(getComputedStyle(stage).top);
		const distance = track.offsetHeight - stage.offsetHeight;
		progress = clamp((pinnedAt - track.getBoundingClientRect().top) / distance);
		if (started) peek = { step: 0, size: 0 };
	}

	function resize() {
		measure();
		selected = letters.length;
		follow();
	}

	// Selects the phrase letter by letter, again for every photo and language.
	$effect(() => {
		void phrase;
		void current;
		let timer: ReturnType<typeof setInterval>;
		let stopped = false;
		document.fonts.ready.then(() => {
			if (stopped) return;
			untrack(measure);
			untrack(follow);
			selected = calm() ? letters.length : 0;
			timer = setInterval(() => {
				if (selected < letters.length) selected++;
				else clearInterval(timer);
			}, LETTER_MS);
		});
		return () => {
			stopped = true;
			clearInterval(timer);
		};
	});

	let resting = 0;

	function go(step: number) {
		const size = peek.step === step ? peek.size : 0;
		previous = current;
		current = wrap(current + step);
		wanted[current] = wanted[wrap(current + step)] = true;
		peek = { step: 0, size: 0 };
		if (calm()) return;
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
		if (event.pointerType !== 'mouse' || started || performance.now() < resting) return;
		const x = (event.clientX - stage.getBoundingClientRect().left) / width - 0.5;
		const near = clamp((Math.abs(x) - 0.15) / 0.35);
		peek = near ? { step: Math.sign(x), size: near ** 2 * width * 0.16 } : { step: 0, size: 0 };
	}

	let startX = 0;
	let swiped = false;

	function press(event: PointerEvent) {
		startX = event.clientX;
		swiped = false;
	}
	function release(event: PointerEvent) {
		const moved = event.clientX - startX;
		if (started || Math.abs(moved) < 40) return;
		swiped = true;
		go(moved < 0 ? 1 : -1);
	}
	function click(step: number) {
		if (!swiped) go(step);
		swiped = false;
	}
</script>

<svelte:window onscroll={follow} onresize={resize} />

<div class="track" bind:this={track}>
	<!-- The mouse and touch handlers are extras: the two buttons do the same. -->
	<div
		class="stage"
		role="presentation"
		bind:this={stage}
		onpointermove={look}
		onpointerleave={() => (peek = { step: 0, size: 0 })}
		onpointerdown={press}
		onpointerup={release}
	>
		<div class="photos" style:opacity={1 - clamp((progress - 0.5) / 0.4)}>
			{#each slides as slide, i (i)}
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
						wait={!wanted[i]}
						onready={loadAnother}
						color={slide.color}
						height="100svh"
						priority={i === 0}
					/>
				</div>
			{/each}
		</div>

		<h1 bind:this={heading}>
			{#each phrase as line, i (i)}<span>{line}</span>{' '}{/each}
		</h1>

		<div class="negative">
			{#each boxes as box, i (i)}
				<i
					style:left="{box.left}px"
					style:top="{box.top}px"
					style:width="{box.right - box.left}px"
					style:height="{box.bottom - box.top}px"
				></i>
			{/each}
		</div>
		{#if caret && !started}
			<div
				class={['caret', { resting: selected === letters.length }]}
				style:left="{caret.right}px"
				style:top="{caret.top}px"
				style:height="{caret.bottom - caret.top}px"
			></div>
		{/if}

		<button class="previous-half" hidden={started} aria-label={labels.previous} onclick={() => click(-1)}
		></button>
		<button class="next-half" hidden={started} aria-label={labels.next} onclick={() => click(1)}
		></button>
		<a class={['down', { started }]} href={target} aria-label={labels.down}>↓</a>
	</div>
</div>

<style>
	.track {
		/* One extra screen of scrolling while the photo stays in place */
		height: calc(200svh - var(--bar-stuck));
	}
	.stage {
		position: sticky;
		top: var(--bar-stuck);
		isolation: isolate;
		height: calc(100svh - var(--bar-stuck));
		overflow: hidden;
		background: #000;
		color: #fff;
		touch-action: pan-y;
		user-select: none;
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

	h1 {
		position: absolute;
		z-index: 2;
		bottom: 0;
		left: 0;
		width: 100%;
		max-width: 74rem; /* does not stretch across big monitors */
		margin: 0;
		/* On phones, part of the stage is below the screen until the bar shrinks. */
		padding: 0 var(--page-side) calc(5rem + var(--bar-full) - var(--bar-stuck));
		font-size: min(8vw, 15svh, 7.5rem);
		font-weight: 900;
		line-height: 1.22;
		letter-spacing: -0.03em;
	}
	h1 span {
		display: block;
		width: fit-content;
		white-space: nowrap;
	}
	h1 span + span {
		margin-left: auto;
	}

	/* Everything white in this layer turns what is below it into its negative. */
	.negative {
		position: absolute;
		z-index: 3;
		inset: 0;
		mix-blend-mode: difference;
		pointer-events: none;
	}
	.negative i {
		position: absolute;
		background: #fff;
	}
	.caret {
		position: absolute;
		z-index: 4;
		width: 0.3rem;
		margin-top: -0.4rem;
		padding-bottom: 0.8rem;
		box-sizing: content-box;
		background: #fff;
		pointer-events: none;
	}
	.caret.resting {
		animation: blink 1s steps(1) 4;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	button {
		position: absolute;
		z-index: 5;
		inset: 0 50% 0 0;
		padding: 0;
		border: 0;
		background: none;
		-webkit-tap-highlight-color: transparent;
	}
	.previous-half {
		cursor:
			url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' fill='none'%3E%3Cpath stroke='%23000' stroke-width='7' d='M28 16H6m9-9-9 9 9 9'/%3E%3Cpath stroke='%23fff' stroke-width='3' d='M27 16H6m8-8-8 8 8 8'/%3E%3C/svg%3E")
				16 16,
			w-resize;
	}
	.next-half {
		inset: 0 0 0 50%;
		cursor:
			url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' fill='none'%3E%3Cpath stroke='%23000' stroke-width='7' d='M4 16h22m-9-9 9 9-9 9'/%3E%3Cpath stroke='%23fff' stroke-width='3' d='M5 16h21m-8-8 8 8-8 8'/%3E%3C/svg%3E")
				16 16,
			e-resize;
	}
	button:focus-visible {
		outline-color: #fff;
		outline-offset: -6px;
	}
	.down {
		position: absolute;
		z-index: 6;
		bottom: calc(1.25rem + var(--bar-full) - var(--bar-stuck));
		left: var(--page-side);
		padding: 0.2rem 0.7rem;
		background: #000;
		color: #fff;
		font-weight: 700;
		text-decoration: none;
	}
	.down.started {
		visibility: hidden;
	}

	@media (max-width: 40rem) {
		h1 {
			font-size: 11.5vw;
		}
		h1 span {
			white-space: normal;
			text-wrap: balance;
		}
		h1 span + span {
			margin-left: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.caret.resting {
			animation: none;
		}
	}
</style>
