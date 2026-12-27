<!--
	Text that gets selected letter by letter, with a cursor, when the link around it is
	hovered, focused or the current page. Selecting turns the colours behind the text into
	their negative, as in the logo: a white layer in "difference" mode inverts whatever is
	below it, so this works on any colour or image.

	Needs an ancestor with `isolation: isolate` and a background.
-->
<script lang="ts">
	let { text }: { text: string } = $props();
</script>

<!--
	The word itself is plain text. On top of it are two invisible copies, split into letters
	so that everything lines up with them: one draws the selection, the other the cursor.
-->
{#snippet copy(name: string)}
	<!-- prettier-ignore -->
	<span class={['copy', name]} aria-hidden="true">{#each text as letter, i}<span class="letter" data-letter={letter} style:--i={i}></span>{/each}</span>
{/snippet}

<span class="text">{text}{@render copy('selection')}{@render copy('cursor')}</span>

<style>
	.text {
		--step: 45ms; /* time per letter */
		--edge: 0.2em; /* how far the selection sticks out at both ends */
		position: relative;
		white-space: pre;
		font-kerning: none; /* keeps the copies aligned with the word */
	}
	.copy {
		position: absolute;
		inset: 0;
		color: transparent;
		pointer-events: none;
	}
	.letter {
		position: relative;
	}
	.letter::before {
		content: attr(data-letter);
	}
	.letter::after {
		content: '';
		position: absolute;
	}

	/* Blending the whole layer at once lets the strips overlap, so no seams show. */
	.selection {
		mix-blend-mode: difference;
	}
	.selection .letter::after {
		inset: 0 -1px 0 0;
		background: #fff;
		visibility: hidden;
	}
	.selection .letter:first-child::after {
		left: calc(-1 * var(--edge));
	}
	.selection .letter:last-child::after {
		right: calc(-1 * var(--edge));
	}

	/* At the right edge of the letter being selected */
	.cursor .letter::after {
		inset: -0.15em auto -0.15em 100%;
		width: 3px;
		background: var(--bar-text);
		opacity: 0;
	}
	.cursor .letter:last-child::after {
		left: calc(100% + var(--edge));
	}

	:global(a:is(:hover, :focus-visible, [aria-current='page'])) {
		.selection .letter::after {
			animation: select 1ms calc(var(--i) * var(--step)) both;
		}
		.cursor .letter::after {
			animation: cursor var(--step) calc(var(--i) * var(--step));
		}
		/* Blinks a few times and then stays still, so that it does not distract. */
		.cursor .letter:last-child::after {
			animation: blink 1s calc(var(--i) * var(--step)) steps(1) 4 forwards;
		}
	}

	@keyframes select {
		from {
			visibility: hidden;
		}
		to {
			visibility: visible;
		}
	}
	@keyframes cursor {
		from,
		to {
			opacity: 1;
		}
	}
	@keyframes blink {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.text {
			--step: 0ms;
		}
		.cursor .letter:last-child::after {
			animation-duration: 1ms !important;
			animation-iteration-count: 1 !important;
		}
	}
</style>
