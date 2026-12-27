<!--
	Projects as rows that open in place. The photo of the open project fills the width of the
	screen, while the text stays in the same column as the closed rows.
-->
<script lang="ts">
	import { untrack } from 'svelte';
	import TintedPhoto from '#lib/components/TintedPhoto.svelte';
	import { href } from '#lib/href.ts';
	import { messages, type Lang } from '#lib/i18n/index.ts';
	import type { Project } from '#lib/types.ts';

	interface Props {
		/** `builders` are the names of the members. */
		projects: (Project & { builders: string[] })[];
		lang: Lang;
	}

	let { projects, lang }: Props = $props();
	const t = $derived(messages[lang].project);

	/** The slug of the open project: the first one to begin with. */
	let open: string | null = $state(untrack(() => projects[0]?.slug ?? null));
	let list: HTMLElement;

	function toggle(event: MouseEvent, slug: string) {
		open = open === slug ? null : slug;
		hold(event.currentTarget as HTMLElement);
	}

	/** Keeps the clicked row under the mouse while the one above it closes. */
	function hold(row: HTMLElement) {
		const top = row.getBoundingClientRect().top;
		const end = performance.now() + 700;
		let taken = false;
		const release = () => (taken = true);
		addEventListener('wheel', release, { once: true, passive: true });
		addEventListener('touchmove', release, { once: true, passive: true });
		(function step() {
			if (taken || performance.now() > end || !list.isConnected) {
				removeEventListener('wheel', release);
				removeEventListener('touchmove', release);
				return;
			}
			scrollBy({ top: row.getBoundingClientRect().top - top, behavior: 'instant' });
			requestAnimationFrame(step);
		})();
	}
</script>

<ul bind:this={list}>
	{#each projects as project, i (project.slug)}
		<li class={{ open: open === project.slug }}>
			<div class="photo"><TintedPhoto src={project.photo} color={project.color} lazy={i > 0} /></div>
			<div class="column">
				<h2>
					<button
						aria-expanded={open === project.slug}
						aria-controls="project-{project.slug}"
						onclick={(event) => toggle(event, project.slug)}
					>
						<span class="name"><span>{project.title}</span></span>
						<span class="status">{t.status[project.status]}</span>
						<span class="sign"></span>
					</button>
				</h2>
				<div class="panel" id="project-{project.slug}">
					<div class="clip">
						<div class="inner">
							<div class="text">
								<p>{project.summary}</p>
								{#if project.builders.length}
									<p>{t.builtBy} {project.builders.join(', ')}</p>
								{/if}
								<p class="links">
									{#if project.website}
										<a class="website" href={project.website}>{t.website} ↗</a>
									{/if}
									<a href={href(lang, 'projects', project.slug)}>{t.more} →</a>
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</li>
	{/each}
</ul>

<style>
	ul {
		--ease: cubic-bezier(0.3, 0.85, 0.25, 1);
		margin: 0;
		padding: 0;
		overflow-anchor: none; /* hold() does this job */
		list-style: none;
	}
	li {
		position: relative;
		isolation: isolate;
	}
	/* Ends at the same place as the rows of the home page. */
	.column {
		max-width: 74.5rem;
		padding-inline: var(--page-side);
	}
	.photo {
		position: absolute;
		z-index: -1;
		inset: 0;
		clip-path: inset(0 100% 0 0);
		transition: clip-path 0.35s var(--ease);
	}
	.open .photo {
		clip-path: inset(0);
		transition: clip-path 0.65s var(--ease);
	}

	h2 {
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
		border-top: 2px solid var(--border);
		background: none;
		color: var(--text);
		font: inherit;
		text-align: left;
		cursor: pointer;
		transition: padding 0.2s var(--ease);
	}
	li:last-child:not(.open) button {
		border-bottom: 2px solid var(--border);
	}
	/* The page is white, so its negative is black. */
	li:not(.open) button:is(:hover, :focus-visible) {
		padding-inline: 1rem;
		background: var(--text);
		color: var(--bg);
	}
	.open button {
		border-color: transparent;
		color: #fff;
	}
	.open button:focus-visible {
		outline-color: #fff;
	}

	.name {
		flex: 1;
		font-size: clamp(1.5rem, 3vw, 2.75rem);
		font-weight: 900;
		line-height: 1.12;
		letter-spacing: -0.02em;
		transition: font-size 0.5s var(--ease);
	}
	.open .name {
		font-size: clamp(1.75rem, 4.5vw, 4rem);
	}
	.name span {
		position: relative;
		display: inline-block;
		margin-left: -0.09em;
		padding: 0 0.09em 0.1em;
	}
	/* The title gets selected: see SelectText.svelte. */
	.name span::after {
		content: '';
		position: absolute;
		inset: 0;
		background: #fff;
		mix-blend-mode: difference;
		clip-path: inset(0 100% 0 0);
	}
	.open .name span::after {
		clip-path: inset(0);
		transition: clip-path 0.4s 0.25s steps(14);
	}

	.open .status {
		padding: 0.1rem 0.5rem;
		background: #000;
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
	.open .sign {
		margin-right: 0.4rem;
		outline: 0.4rem solid #000;
		background: #000;
	}
	.open .sign::before,
	.open .sign::after {
		rotate: 180deg;
	}

	.panel {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.5s var(--ease);
	}
	.open .panel {
		grid-template-rows: 1fr;
	}
	.clip {
		min-height: 0;
		overflow: hidden;
		visibility: hidden; /* keeps closed links out of reach of the keyboard */
		transition: visibility 0s 0.5s;
	}
	.open .clip {
		visibility: visible;
		transition-delay: 0s;
	}
	.inner {
		display: flex;
		align-items: end;
		/* Follows the height of the screen, so that the closed rows stay in view */
		min-height: clamp(11rem, 26svh, 24rem);
		padding-block: 0.5rem 1.25rem;
	}
	.text {
		max-width: 40rem;
		padding: 0.8rem 1rem;
		background: #000;
		color: #fff;
	}
	.text p {
		margin: 0 0 0.6rem;
	}
	.text .links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.25rem;
		margin: 0;
	}
	.text a {
		color: inherit;
		font-weight: 800;
	}
	.text .website {
		padding: 0.25rem 0.75rem;
		background: var(--yellow);
		color: #000;
		text-decoration: none;
	}
	.text a:focus-visible {
		outline-color: #fff;
	}

	@media (max-width: 40rem) {
		button {
			gap: 0.9rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		li,
		li :global(*),
		.name span::after,
		.sign::before,
		.sign::after {
			transition: none !important;
		}
	}
</style>
