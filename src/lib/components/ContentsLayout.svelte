<!--
	A page with a table of contents at the side. Each entry of `sections` needs a <section>
	with that id among the children. `--section-gap` is the space between them.
-->
<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import Contents from '#lib/components/Contents.svelte';

	let { children, ...contents }: ComponentProps<typeof Contents> & { children: Snippet } = $props();
</script>

<div class="page">
	<Contents {...contents} />
	<div class="sections">{@render children()}</div>
</div>

<style>
	.page {
		display: grid;
		grid-template-columns: 13rem minmax(0, 52rem);
		gap: clamp(2rem, 6vw, 7rem);
		padding: var(--page-top, 3rem) var(--page-side) 0;
	}
	.sections > :global(section) {
		padding-bottom: var(--section-gap, 7rem);
		scroll-margin-top: calc(var(--bar-stuck) + 3rem);
	}
	.sections > :global(section:last-child) {
		padding-bottom: var(--space-l);
	}
	.sections > :global(section > h2) {
		margin: 0 0 1.25rem;
		font-size: 1.125rem;
	}

	@media (max-width: 48rem) {
		.page {
			--contents-strip: 3rem;
			display: block;
			padding: 0;
		}
		.sections {
			padding: 3rem var(--page-side) 0;
		}
		.sections > :global(section) {
			padding-bottom: min(var(--section-gap, 7rem), 5rem);
			scroll-margin-top: calc(var(--bar-stuck) + 5rem);
		}
	}
</style>
