<!-- The name of the page, small, and a sentence about it, large. -->
<script lang="ts">
	let { title, sentence }: { title: string; sentence: string } = $props();
</script>

<header>
	<h1>{title}</h1>
	<p>{sentence}</p>
</header>

<style>
	header {
		padding: 2rem var(--page-side);
	}
	h1 {
		margin: 0 0 0.5rem;
		font-size: 1.125rem;
	}
	p {
		margin: 0;
		font-size: clamp(1.625rem, 2.7vw, 2.75rem);
		font-weight: 800;
		line-height: 1.18;
		letter-spacing: -0.025em;
	}
</style>
