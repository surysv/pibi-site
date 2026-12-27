<script lang="ts">
	interface Props {
		rows: { href: string; title: string; note: string }[];
		large?: boolean;
	}

	let { rows, large = false }: Props = $props();
</script>

<ul class={{ large }}>
	{#each rows as row (row.href)}
		<li><a href={row.href}><strong>{row.title}</strong><span>{row.note}</span></a></li>
	{/each}
</ul>

<style>
	ul {
		margin: 0;
		padding: 0;
		border-bottom: 2px solid var(--border);
		list-style: none;
	}
	a {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		padding-block: 0.9rem;
		border-top: 2px solid var(--border);
		color: var(--text);
		text-decoration: none;
	}
	strong {
		flex: 1;
		font-size: 1.375rem;
		line-height: 1.15;
	}
	.large strong {
		font-size: clamp(1.5rem, 2.6vw, 2.25rem);
		font-weight: 900;
		letter-spacing: -0.02em;
	}
	/* The page is white, so its negative is black. */
	a:is(:hover, :focus-visible) {
		padding-inline: 1rem;
		background: var(--text);
		color: var(--bg);
	}
</style>
