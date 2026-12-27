<!-- Questions that open in place, one at a time. A link to the id of one of them, such as #contact, opens it. -->
<script lang="ts">
	import { onMount } from 'svelte';
	import { hold } from '#lib/hold.ts';
	import type { Question } from '#lib/types.ts';

	let { title, questions }: { title: string; questions: Question[] } = $props();

	/** Addresses in the answers become links. The brackets make split() keep them. */
	const email = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/;

	let open: string | null = $state(null);

	function toggle(event: MouseEvent, id: string) {
		open = open === id ? null : id;
		hold(event.currentTarget as HTMLElement);
	}

	function reveal(hash: string | undefined) {
		const id = hash?.slice(1);
		if (questions.some((q) => q.id === id)) open = id!;
	}

	onMount(() => reveal(location.hash));
</script>

<!-- Listens to clicks, because clicking a link twice does not change the address again. -->
<svelte:document
	onclick={(event) => reveal((event.target as Element).closest<HTMLAnchorElement>('a[href]')?.hash)}
/>

<section id="questions">
	<h2>{title}</h2>
	<ul>
		{#each questions as { id, question, answer } (id)}
			<li {id} class={{ open: open === id }}>
				<h3>
					<button
						aria-expanded={open === id}
						aria-controls="{id}-answer"
						onclick={(event) => toggle(event, id)}
					>
						<span class="question"><span>{question}</span></span>
						<span class="sign"></span>
					</button>
				</h3>
				<div class="panel" id="{id}-answer">
					<div class="clip"><p>
							{#each answer.split(email) as part, i (i)}
								{#if i % 2}<a href="mailto:{part}">{part}</a>{:else}{part}{/if}
							{/each}
						</p></div>
				</div>
			</li>
		{/each}
	</ul>
</section>

<style>
	section {
		--ease: cubic-bezier(0.3, 0.85, 0.25, 1);
		/* Ends at the same place as the rows of the other pages. */
		max-width: 74.5rem;
		padding: 3rem var(--page-side) 0;
		scroll-margin-top: var(--bar-stuck);
	}
	h2 {
		margin: 0 0 1.25rem;
		font-size: 1.125rem;
	}
	ul {
		margin: 0;
		padding: 0;
		border-bottom: 2px solid var(--border);
		overflow-anchor: none; /* hold() does this job */
		list-style: none;
	}
	li {
		border-top: 2px solid var(--border);
		scroll-margin-top: calc(var(--bar-stuck) + 3rem);
	}
	h3 {
		margin: 0;
		font: inherit;
	}
	button {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		width: 100%;
		padding: 0.8rem 0;
		border: 0;
		background: none;
		color: var(--text);
		font: inherit;
		text-align: left;
		cursor: pointer;
		transition: padding 0.2s var(--ease);
	}
	/* The page is white, so its negative is black. */
	li:not(.open) button:is(:hover, :focus-visible) {
		padding-inline: 1rem;
		background: var(--text);
		color: var(--bg);
	}
	.question {
		flex: 1;
		font-size: clamp(1.5rem, 3vw, 2.75rem);
		font-weight: 900;
		line-height: 1.12;
		letter-spacing: -0.02em;
	}
	.question span {
		margin-left: -0.12em;
		padding: 0 0.12em 0.05em;
		-webkit-box-decoration-break: clone;
		box-decoration-break: clone;
		background: linear-gradient(var(--yellow), var(--yellow)) 0 0 / 0 100% no-repeat;
		transition: background-size 0.45s var(--ease);
	}
	.open .question span {
		background-size: 100% 100%;
	}
	/* A plus that turns into a minus */
	.sign {
		position: relative;
		flex: none;
		width: 1.25rem;
		height: 1.25rem;
	}
	.sign::before,
	.sign::after {
		content: '';
		position: absolute;
		inset: calc(50% - 2px) 0;
		background: currentColor;
		transition: rotate 0.35s var(--ease);
	}
	.sign::after {
		rotate: 90deg;
	}
	.open .sign::before,
	.open .sign::after {
		rotate: 180deg;
	}

	.panel {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.45s var(--ease);
	}
	.open .panel {
		grid-template-rows: 1fr;
	}
	.clip {
		min-height: 0;
		overflow: hidden;
		visibility: hidden; /* keeps closed answers away from screen readers */
		transition: visibility 0s 0.45s;
	}
	.open .clip {
		visibility: visible;
		transition-delay: 0s;
	}
	p {
		max-width: 40rem;
		margin: 0;
		padding: 0.25rem 0 1.75rem;
		font-size: 1.25rem;
	}

	@media (prefers-reduced-motion: reduce) {
		section *,
		.sign::before,
		.sign::after {
			transition: none !important;
		}
	}
</style>
