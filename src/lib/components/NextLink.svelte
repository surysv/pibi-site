<!-- At the end of a project or post: a wide row that leads to another one. -->
<script lang="ts">
	let { label, title, href }: { label: string; title: string; href: string } = $props();
</script>

<div>
	<a {href}>
		<span class="label">{label}</span>
		<strong>{title}</strong>
		<span class="arrow" aria-hidden="true">→</span>
	</a>
</div>

<style>
	/* Always right above the bottom bar, also on short pages */
	:global(main:has(> div:last-child > a:only-child)) {
		display: flex;
		flex-direction: column;
	}
	:global(main:has(> div:last-child > a:only-child) + footer) {
		margin-top: 0;
	}
	div {
		margin-top: auto;
		padding-top: 4.5rem;
	}
	a {
		display: flex;
		align-items: baseline;
		gap: 0.25rem 1.5rem;
		padding: 1.25rem var(--page-side);
		border-top: 2px solid var(--border);
		color: var(--text);
		text-decoration: none;
		transition: padding 0.2s cubic-bezier(0.3, 0.85, 0.25, 1);
	}
	/* The page is white, so its negative is black. */
	a:is(:hover, :focus-visible) {
		padding-left: calc(var(--page-side) + 1rem);
		background: var(--text);
		color: var(--bg);
	}
	a:focus-visible {
		outline-offset: -6px;
	}
	.label {
		font-weight: 800;
	}
	strong {
		flex: 1;
		font-size: clamp(1.5rem, 3vw, 2.75rem);
		font-weight: 900;
		line-height: 1.12;
		letter-spacing: -0.02em;
	}
	.arrow {
		font-size: 1.5rem;
		font-weight: 900;
	}

	@media (max-width: 48rem) {
		a {
			flex-wrap: wrap;
		}
		.label {
			flex-basis: 100%;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		a {
			transition: none;
		}
	}
</style>
