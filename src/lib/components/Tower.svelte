<!--
	A small game for the 404 page: drop each block on the last one, and whatever sticks out is cut
	off. The best score stays in the visitor's browser.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { messages, type Lang } from '#lib/i18n/index.ts';

	let { lang }: { lang: Lang } = $props();
	const t = $derived(messages[lang].error.game);

	const storageKey = 'tower-best';
	/** All sizes are in CSS pixels, and speeds are per second. */
	const blockHeight = 24;
	/** Closer than this counts as a perfect drop, and nothing is cut off. */
	const tolerance = 5;

	interface Block {
		x: number;
		width: number;
	}
	interface Offcut extends Block {
		level: number;
		fall: number;
		speed: number;
	}

	let mode: 'ready' | 'playing' | 'over' = $state('ready');
	let score = $state(0);
	let best = $state(0);

	let button: HTMLButtonElement;
	let canvas: HTMLCanvasElement;
	let ctx: CanvasRenderingContext2D;
	let colors: string[] = [];
	let font = '';
	let width = 0;
	let height = 0;

	let pile: Block[] = [];
	let offcuts: Offcut[] = [];
	/** Position of the moving block in its swing, as an angle */
	let swing = 0;
	/** How far the view has moved up */
	let camera = 0;
	let flash = 0;
	let frame = 0;
	let last = 0;
	let ended = 0;

	onMount(() => {
		try {
			best = Number(localStorage.getItem(storageKey)) || 0;
		} catch {
			// Storage can be blocked; the game still works.
		}
		const style = getComputedStyle(button);
		colors = ['--blue', '--red', '--green', '--pink', '--yellow'].map((name) =>
			style.getPropertyValue(name)
		);
		font = `900 16px ${style.fontFamily}`;
		ctx = canvas.getContext('2d')!;
		const observer = new ResizeObserver(fit);
		observer.observe(canvas);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	});

	function fit() {
		const before = width;
		width = canvas.clientWidth;
		height = canvas.clientHeight;
		canvas.width = width * devicePixelRatio;
		canvas.height = height * devicePixelRatio;
		ctx.scale(devicePixelRatio, devicePixelRatio);
		if (!pile.length) reset();
		// Keeps the tower in the middle if the window changes during a game.
		else for (const block of [...pile, ...offcuts]) block.x += (width - before) / 2;
		draw();
	}

	function reset() {
		const base = width * 0.5;
		pile = [{ x: (width - base) / 2, width: base }];
		offcuts = [];
		swing = -Math.PI / 2;
		camera = 0;
		flash = 0;
	}

	function moving(): Block {
		const block = pile.at(-1)!.width;
		return { x: ((width - block) / 2) * (1 + Math.sin(swing)), width: block };
	}

	function press() {
		if (mode === 'playing') return drop();
		// Someone still tapping when the game ends should get to see the score.
		if (performance.now() - ended < 500) return;
		reset();
		score = 0;
		mode = 'playing';
		last = performance.now();
		cancelAnimationFrame(frame);
		frame = requestAnimationFrame(loop);
	}

	function drop() {
		const under = pile.at(-1)!;
		const block = moving();
		const left = Math.max(under.x, block.x);
		const right = Math.min(under.x + under.width, block.x + block.width);

		if (right <= left) {
			offcuts.push({ ...block, level: pile.length, fall: 0, speed: 0 });
			return end();
		}
		if (Math.abs(block.x - under.x) < tolerance) {
			pile.push({ ...under });
			flash = 1;
		} else {
			offcuts.push({
				x: block.x < under.x ? block.x : right,
				width: block.width - (right - left),
				level: pile.length,
				fall: 0,
				speed: 0
			});
			pile.push({ x: left, width: right - left });
		}
		score = pile.length - 1;
		// The next block comes from the other side.
		swing = score % 2 ? Math.PI / 2 : -Math.PI / 2;
	}

	function end() {
		mode = 'over';
		ended = performance.now();
		if (score <= best) return;
		best = score;
		try {
			localStorage.setItem(storageKey, String(best));
		} catch {
			// Storage can be blocked; the score lasts until the page closes.
		}
	}

	function loop(now: number) {
		// A long pause, such as another tab, counts as a short one.
		const seconds = Math.min((now - last) / 1000, 0.04);
		last = now;
		if (mode === 'playing') swing += seconds * Math.min(1.7 + score * 0.06, 4);
		flash = Math.max(0, flash - seconds * 3);
		const target = Math.max(0, (pile.length + 1) * blockHeight - height * 0.6);
		camera += (target - camera) * Math.min(1, seconds * 6);
		for (const piece of offcuts) {
			piece.speed += 1400 * seconds;
			piece.fall += piece.speed * seconds;
		}
		offcuts = offcuts.filter((piece) => piece.fall < height * 2);
		draw();
		if (mode === 'playing' || offcuts.length) frame = requestAnimationFrame(loop);
	}

	function draw() {
		const top = (level: number) => height - (level + 1) * blockHeight + camera;
		const paint = (block: Block, level: number, y: number) => {
			ctx.fillStyle = level ? colors[(level - 1) % colors.length] : '#000';
			ctx.fillRect(block.x, y, block.width, blockHeight);
		};

		ctx.clearRect(0, 0, width, height);
		pile.forEach((block, level) => {
			paint(block, level, top(level));
			// Every fifth block is yellow and shows its number.
			if (level && level % 5 === 0 && block.width > 30) {
				ctx.fillStyle = '#000';
				ctx.font = font;
				ctx.textAlign = 'center';
				ctx.fillText(String(level), block.x + block.width / 2, top(level) + 18);
			}
		});
		for (const piece of offcuts) paint(piece, piece.level, top(piece.level) + piece.fall);
		if (mode === 'playing') paint(moving(), pile.length, top(pile.length));
		if (flash) {
			const block = pile.at(-1)!;
			ctx.strokeStyle = '#000';
			ctx.lineWidth = 6 * flash;
			ctx.strokeRect(block.x, top(pile.length - 1), block.width, blockHeight);
		}
	}
</script>

<section aria-labelledby="tower-title">
	<h2 id="tower-title">{t.title}</h2>
	<!-- Reacts when pressed, not when released: timing is the whole game. -->
	<button
		bind:this={button}
		aria-label="{mode === 'over' ? t.again : t.play}. {t.how}"
		onpointerdown={(event) => {
			if (event.button !== 0) return;
			button.focus({ preventScroll: true });
			press();
		}}
		onkeydown={(event) => {
			if (event.key !== ' ' && event.key !== 'Enter') return;
			event.preventDefault();
			if (!event.repeat) press();
		}}
		onkeyup={(event) => {
			// Some browsers also click when the space bar is released.
			if (event.key === ' ') event.preventDefault();
		}}
		onclick={(event) => {
			// Screen readers click without a pointer or a key.
			if (event.detail === 0) press();
		}}
	>
		<canvas bind:this={canvas}></canvas>
		{#if mode !== 'playing'}
			<span class="sign">
				<strong>{mode === 'over' ? t.again : t.play}</strong>
				{t.how}
			</span>
		{/if}
	</button>
	<p class="scores" role="status">
		<span>{t.score}: {score}</span>
		<span>{t.best}: {best}</span>
	</p>
	<p class="joke">{t.leaderboard}</p>
</section>

<style>
	section {
		width: 100%;
		max-width: 17rem;
	}
	h2 {
		margin: 0 0 0.5rem;
		font-size: 1rem;
	}
	button {
		position: relative;
		display: block;
		width: 100%;
		height: 17rem;
		padding: 0;
		border: 2px solid var(--border);
		background: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
		touch-action: manipulation;
		user-select: none;
		-webkit-user-select: none;
	}
	canvas {
		display: block;
		width: 100%;
		height: 100%;
	}
	.sign {
		position: absolute;
		inset: 1.5rem 1.5rem auto;
		padding: 0.5rem 0.75rem 0.7rem;
		background: #000;
		color: #fff;
		font-size: 0.875rem;
		line-height: 1.35;
	}
	.sign strong {
		display: block;
		font-size: 1.5rem;
		font-weight: 900;
	}
	button:hover .sign {
		background: var(--yellow);
		color: #000;
	}
	p {
		margin: 0;
	}
	.scores {
		display: flex;
		justify-content: space-between;
		margin-top: 0.4rem;
		font-weight: 800;
	}
	.joke {
		font-size: 0.875rem;
	}
</style>
