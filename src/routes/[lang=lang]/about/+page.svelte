<!--
	One sentence that fills the first screen, with the questions after it. Pointing at a coloured
	word shows more about it below the sentence. Clicking or tapping a name keeps it there, so that
	its links can be reached.
-->
<script lang="ts">
	import logo from '#lib/assets/logo-trimmed.webp';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import Questions from '#lib/components/Questions.svelte';
	import { href } from '#lib/href.ts';
	import { messages } from '#lib/i18n/index.ts';
	import type { Member } from '#lib/types.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const lang = $derived(params.lang);
	const t = $derived(messages[lang].about);

	/** Colours the words take in turn, each with a readable text colour */
	const colors = [
		['var(--blue)', '#fff'],
		['var(--red)', '#fff'],
		['var(--green)', '#fff'],
		['var(--pink)', '#000'],
		['var(--yellow)', '#000']
	];

	interface Word {
		id: string;
		text: string;
		order: number;
		member?: Member;
		href?: string;
		note?: string;
	}

	/** The sentence, with the names in place: plain text and coloured words. */
	const parts = $derived.by(() => {
		const list: (string | Word)[] = [];
		let order = 0;
		for (const part of t.sentence) {
			if (typeof part === 'string') {
				list.push(part);
			} else if ('members' in part) {
				// Adds the commas and the "and" of each language. British English has no comma before it.
				const locale = lang === 'en' ? 'en-GB' : lang;
				const names = new Intl.ListFormat(locale).formatToParts(
					data.members.map((m) => m.name)
				);
				let next = 0;
				for (const { type, value } of names) {
					if (type === 'literal') {
						list.push(value);
						continue;
					}
					const member = data.members[next++];
					list.push({ id: `who-${member.id}`, text: value, order: order++, member });
				}
			} else if (part.to === 'contact') {
				list.push({ id: 'to-contact', text: part.text, order: order++, href: '#contact', note: t.notes.contact });
			} else {
				list.push({
					id: `to-${part.to.replace('/', '-')}`,
					text: part.text,
					order: order++,
					href: href(lang, ...part.to.split('/')),
					note: part.to === 'blog' ? t.notes.blog : data.summaries[part.to]
				});
			}
		}
		return list;
	});
	const words = $derived(parts.filter((part) => typeof part !== 'string'));

	let pointed: string | null = $state(null);
	let kept: string | null = $state(null);
	const shown = $derived(pointed ?? kept);

	const keep = (id: string) => (kept = kept === id ? null : id);

	/** Shared by names and links. Touch screens have no pointing, only tapping. */
	const preview = (id: string) => ({
		onpointerenter: (event: PointerEvent) => {
			if (event.pointerType === 'mouse') pointed = id;
		},
		onpointerleave: () => (pointed = null),
		onfocus: (event: FocusEvent) => {
			if ((event.currentTarget as HTMLElement).matches(':focus-visible')) pointed = id;
		},
		onblur: () => (pointed = null)
	});

	/** Scrolls smoothly to a place on this page, and moves the keyboard there too. */
	function glide(event: MouseEvent) {
		const target = document.querySelector((event.currentTarget as HTMLAnchorElement).hash);
		if (!target) return;
		event.preventDefault();
		target.querySelector('button')?.focus({ preventScroll: true });
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		target.scrollIntoView({ behavior: still ? 'instant' : 'smooth' });
	}

	const paint = (order: number) => {
		const [color, on] = colors[order % colors.length];
		return `--color: ${color}; --on-color: ${on}; --order: ${order}`;
	};
</script>

<PageMeta title={t.title} description={messages[lang].tagline} />

<div class="first">
	<h1>{t.title}</h1>

	<!-- prettier-ignore -->
	<p class="sentence">{#each parts as part, i (i)}{#if typeof part === 'string'}{part}{:else if part.member}<span
		class={['word', { on: shown === part.id }]}
		style={paint(part.order)}
		role="button"
		tabindex="0"
		aria-expanded={shown === part.id}
		aria-controls={part.id}
		onclick={() => keep(part.id)}
		onkeydown={(event) => {
			if (event.key !== 'Enter' && event.key !== ' ') return;
			event.preventDefault();
			keep(part.id);
		}}
		{...preview(part.id)}>{part.text}</span>{:else}<a
		class={['word', { on: shown === part.id }]}
		style={paint(part.order)}
		href={part.href}
		onclick={part.href?.startsWith('#') ? glide : undefined}
		{...preview(part.id)}>{part.text}</a>{/if}{/each}</p>

	<div class="below">
		<!-- All of them share one place, so nothing moves when they change. -->
		<div class="details">
			<p class={{ on: !shown }}>{t.hint}</p>
			{#each words as word (word.id)}
				<div id={word.id} class={{ on: shown === word.id }} style={paint(word.order)}>
					{#if word.member}
						<p><strong class="role">{word.member.role[lang]}</strong></p>
						<p>{word.member.bio[lang]}</p>
						{#if word.member.links.length}
							<p class="links">
								{#each word.member.links as link (link.url)}
									<a href={link.url}>{link.label} ↗</a>
								{/each}
							</p>
						{/if}
					{:else}
						<p>{word.note}</p>
					{/if}
				</div>
			{/each}
		</div>

		<a class="down" href="#questions" onclick={glide}>{t.questionsTitle} ↓</a>

		<div class="logo"><img src={logo} alt="PIBI" width="989" height="639" /></div>
	</div>
</div>

<Questions title={t.questionsTitle} questions={t.questions} />

<style>
	.first {
		--ease: cubic-bezier(0.3, 0.85, 0.25, 1);
		display: flex;
		flex-direction: column;
		/* Exactly the rest of the screen, so that the bottom bar stays out of sight */
		min-height: calc(100svh - var(--bar-full));
		padding: 2rem var(--page-side) 0;
		/* The line that the logo stands on */
		border-bottom: 2px solid var(--border);
	}
	h1 {
		margin: 0 0 1rem;
		font-size: 1.125rem;
	}
	.sentence {
		margin: 0;
		/* Follows both the width and the height of the screen */
		font-size: clamp(2.125rem, min(5.6vw, 8.8svh), 11rem);
		font-weight: 900;
		line-height: 1.18;
		letter-spacing: -0.035em;
	}

	/* The underline grows into a highlight. The highlight is a little lower than a line of text,
	   so it never covers the lines around it. */
	.word {
		margin-inline: -0.05em;
		padding-inline: 0.05em;
		-webkit-box-decoration-break: clone;
		box-decoration-break: clone;
		background: linear-gradient(var(--color), var(--color)) 0 calc(100% - 0.06em) / 100% 0.1em no-repeat;
		color: inherit;
		text-decoration: none;
		cursor: pointer;
		transition:
			background-size 0.4s var(--ease),
			color 0.25s;
		/* When the page opens, the underlines are drawn one after another. */
		animation: draw 0.6s calc(0.15s + var(--order) * 0.09s) var(--ease) backwards;
	}
	.word.on {
		background-size: 100% 1.1em;
		color: var(--on-color);
	}
	@keyframes draw {
		from {
			background-size: 0 0.1em;
		}
	}

	/* The details and the link to the questions, with the logo on the right */
	.below {
		display: grid;
		flex: 1;
		grid-template: 'details logo' 1fr 'down logo' auto / 1fr clamp(14rem, 34vw, 44rem);
		column-gap: 2rem;
	}
	.logo {
		position: relative;
		grid-area: logo;
		min-height: 9rem;
	}
	/* As large as the space that the sentence leaves, always at the bottom right */
	.logo img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: contain;
		object-position: right bottom;
	}
	@media (max-width: 40rem) {
		.below {
			grid-template: 'details details' 1fr 'down logo' auto / minmax(0, 1fr) 10.5rem;
			column-gap: 1rem;
		}
		.logo {
			min-height: 7rem;
		}
	}

	.details {
		display: grid;
		grid-area: details;
		align-items: start;
		padding-block: 1.75rem;
		font-size: 1.25rem;
	}
	.details > * {
		grid-area: 1 / 1;
		max-width: 40rem;
		margin: 0;
		opacity: 0;
		visibility: hidden;
		translate: 0 0.5rem;
		transition:
			opacity 0.2s,
			translate 0.2s,
			visibility 0s 0.2s;
	}
	.details > .on {
		opacity: 1;
		visibility: visible;
		translate: 0;
		transition:
			opacity 0.35s 0.1s,
			translate 0.45s 0.1s var(--ease),
			visibility 0s;
	}
	.details p {
		margin-block: 0 0.4rem;
	}
	.role {
		padding: 0.1rem 0.5rem;
		background: var(--color);
		color: var(--on-color);
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.25rem;
	}
	.links a,
	.down {
		color: inherit;
		font-weight: 800;
		text-decoration-thickness: 3px;
		text-underline-offset: 0.2em;
	}
	.down {
		grid-area: down;
		align-self: end;
		justify-self: start;
		margin-bottom: 1.5rem;
		font-size: 1.25rem;
	}
	.links a:hover,
	.down:hover {
		background: var(--text);
		color: var(--bg);
	}

	@media (prefers-reduced-motion: reduce) {
		.word,
		.details > * {
			animation: none;
			transition: none !important;
		}
	}
</style>
