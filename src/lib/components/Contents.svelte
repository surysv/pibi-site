<!--
	Table of contents that follows the reader: a yellow marker slides to the current section.
	A list at the side, or a strip under the top bar on small screens.
-->
<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		label: string;
		/** The id of each section on the page, and its title. */
		sections: { id: string; title: string }[];
	}

	let { label, sections }: Props = $props();

	let nav: HTMLElement;
	const links: HTMLElement[] = $state([]);
	let current = $state(0);
	let marker = $state({ left: 0, top: 0, width: 0, height: 0 });
	/** Avoids sliding in from the corner when the page opens. */
	let ready = $state(false);

	/** A clicked section stays marked until the reader scrolls, even if it cannot reach the top. */
	let chosen = false;
	const release = () => (chosen = false);

	function follow() {
		if (chosen) return;
		const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
		const passed = sections.filter(({ id }) => {
			const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
			return top < innerHeight * 0.3;
		}).length;
		// Before any scrolling it is always the first, even if the screen is tall enough for more.
		if (scrollY <= 0) current = 0;
		else current = atEnd ? sections.length - 1 : Math.max(0, passed - 1);
	}

	function place() {
		const link = links[current];
		marker = {
			left: link.offsetLeft,
			top: link.offsetTop,
			width: link.offsetWidth,
			height: link.offsetHeight
		};
		// Only matters when the strip is wider than the screen.
		nav.scrollTo({ left: link.offsetLeft - 24, behavior: 'smooth' });
	}

	$effect(() => {
		void sections;
		place();
	});

	onMount(() => {
		follow();
		document.fonts.ready.then(place);
		const frame = requestAnimationFrame(() => (ready = true));
		return () => cancelAnimationFrame(frame);
	});
</script>

<svelte:window
	onwheel={release}
	ontouchmove={release}
	onpointerdown={release}
	onkeydown={release}
	onscroll={follow}
	onresize={() => {
		follow();
		place();
	}}
/>

<nav aria-label={label} bind:this={nav}>
	<div
		class={['marker', { ready }]}
		style:translate="{marker.left}px {marker.top}px"
		style:width="{marker.width}px"
		style:height="{marker.height}px"
	></div>
	{#each sections as section, i (section.id)}
		<a
			href="#{section.id}"
			aria-current={i === current ? 'location' : undefined}
			onclick={() => {
				current = i;
				chosen = true;
			}}
			bind:this={links[i]}>{section.title}</a
		>
	{/each}
</nav>

<style>
	nav {
		position: sticky;
		top: calc(var(--bar-stuck) + 3rem);
		align-self: start;
		font-size: 1.125rem;
		font-weight: 800;
	}
	.marker {
		position: absolute;
		top: 0;
		left: 0;
		background: var(--yellow);
	}
	.marker.ready {
		transition:
			translate 0.3s cubic-bezier(0.3, 0.9, 0.3, 1),
			width 0.3s cubic-bezier(0.3, 0.9, 0.3, 1);
	}
	a {
		position: relative;
		display: block;
		width: fit-content;
		padding: 0.15rem 0.5rem;
		color: var(--text);
		text-decoration: none;
	}
	a:hover {
		text-decoration: underline;
		text-decoration-thickness: 3px;
		text-underline-offset: 0.25em;
	}

	@media (max-width: 48rem) {
		nav {
			top: var(--bar-stuck);
			z-index: 1;
			display: flex;
			height: var(--contents-strip);
			padding-inline: calc(var(--page-side) - 0.75rem);
			border-block: 2px solid var(--border);
			background: var(--bg);
			font-size: 1rem;
			overflow-x: auto;
			scrollbar-width: none;
		}
		a {
			display: flex;
			align-items: center;
			padding: 0 0.75rem;
			white-space: nowrap;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.marker.ready {
			transition: none;
		}
	}
</style>
