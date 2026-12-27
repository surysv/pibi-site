<script lang="ts">
	import { page } from '$app/state';
	import SelectText from '#lib/components/SelectText.svelte';
	import { href } from '#lib/href.ts';
	import { messages, type Lang } from '#lib/i18n/index.ts';

	let { lang }: { lang: Lang } = $props();
	const t = $derived(messages[lang]);
	const about = $derived(href(lang, 'about'));
</script>

<footer>
	<span>© {new Date().getFullYear()} PIBI</span>
	<nav aria-label={t.footer.label}>
		<a
			href={about}
			aria-current={page.route.id === '/[lang=lang]/about' ? 'page' : undefined}
		>
			<SelectText text={t.about.title} />
		</a>
		<a href="{about}#contact"><SelectText text={t.about.contact} /></a>
		<!-- TODO: make this a link once the GitHub address is known. -->
		<span class="soon" title={t.footer.soon}>GitHub</span>
	</nav>
</footer>

<style>
	footer {
		isolation: isolate;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		column-gap: var(--space-l);
		margin-top: var(--space-xl);
		padding: var(--space-m) 1.25rem;
		background: var(--bar);
		color: var(--bar-text);
		font-weight: 700;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		column-gap: var(--space-l);
	}
	a,
	.soon {
		padding-block: var(--space-s);
		color: inherit;
		text-decoration: none;
	}
	a:focus-visible {
		outline-color: currentColor;
	}
	.soon {
		cursor: not-allowed;
		text-decoration: underline dotted;
		text-underline-offset: 0.25em;
	}
</style>
