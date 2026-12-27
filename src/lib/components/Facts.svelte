<!-- Short facts about a project or post, such as who made it and when. -->
<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		facts: { label: string; values: string[] }[];
		/** Anything else, such as links. */
		children?: Snippet;
	}

	let { facts, children }: Props = $props();
</script>

<div class="facts">
	<dl>
		{#each facts as { label, values } (label)}
			<dt>{label}</dt>
			{#each values as value (value)}<dd>{value}</dd>{/each}
		{/each}
	</dl>
	{@render children?.()}
</div>

<style>
	dl {
		margin: 0;
	}
	dt {
		font-size: 0.9375rem;
	}
	dd {
		margin: 0;
		font-size: 1.125rem;
		font-weight: 800;
		line-height: 1.35;
	}
	dd + dt {
		margin-top: 0.9rem;
	}
</style>
