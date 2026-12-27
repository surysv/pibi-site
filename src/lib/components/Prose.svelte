<!-- The look of the texts written in Markdown, in posts and project pages. -->
<script lang="ts">
	import type { Component } from 'svelte';

	let { Body }: { Body: Component } = $props();
</script>

<div class="prose"><Body /></div>

<style>
	.prose {
		max-width: 42rem;
		font-size: 1.1875rem;
		line-height: 1.65;

		/* The elements come from Markdown, so Svelte cannot see them here. */
		:global {
			> * {
				margin-block: 1.1em 0;
			}
			> :first-child {
				margin-top: 0;
			}
			h2,
			h3 {
				font-weight: 900;
				line-height: 1.15;
				letter-spacing: -0.02em;
				scroll-margin-top: calc(var(--bar-stuck) + var(--contents-strip, 0rem) + 2rem);
			}
			h2 {
				margin-top: 2.75rem;
				font-size: 1.875rem;
			}
			h3 {
				margin-top: 2rem;
				font-size: 1.375rem;
			}
			a {
				color: inherit;
				font-weight: 800;
				text-decoration-thickness: 3px;
				text-underline-offset: 0.2em;
			}
			a:hover {
				background: var(--text);
				color: var(--bg);
			}
			ul,
			ol {
				padding-left: 1.3em;
			}
			ul {
				list-style: square;
			}
			li::marker {
				color: var(--blue);
				font-weight: 800;
			}
			img {
				display: block;
			}
			blockquote {
				margin-inline: 0;
				font-size: 1.5rem;
				font-weight: 800;
				line-height: 1.4;
			}
			blockquote p {
				display: inline;
				padding: 0.05em 0.15em;
				-webkit-box-decoration-break: clone;
				box-decoration-break: clone;
				background: var(--yellow);
			}
			code {
				padding: 0 0.25em;
				background: var(--text);
				color: var(--bg);
				font-size: 0.9em;
			}
			pre {
				padding: 1rem 1.25rem;
				border: 0;
				background: var(--text);
				color: var(--bg);
				font-size: 1rem;
				line-height: 1.5;
			}
			pre code {
				padding: 0;
				font-size: 1em;
			}
			table {
				display: block;
				overflow-x: auto;
				border-collapse: collapse;
			}
			th,
			td {
				padding: 0.5rem 1.5rem 0.5rem 0;
				border-bottom: 2px solid var(--border);
				text-align: left;
			}
		}
	}
</style>
