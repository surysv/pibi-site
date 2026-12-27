<script lang="ts">
	import ContentsLayout from '#lib/components/ContentsLayout.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PageTitle from '#lib/components/PageTitle.svelte';
	import { href } from '#lib/href.ts';
	import { formatMonth, messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const lang = $derived(params.lang);
	const t = $derived(messages[lang]);

	/** Posts come newest first, so the months do too. */
	const months = $derived.by(() => {
		const groups: { id: string; title: string; posts: typeof data.posts }[] = [];
		for (const post of data.posts) {
			const id = `m-${post.date.slice(0, 7)}`;
			if (groups.at(-1)?.id !== id) {
				groups.push({ id, title: formatMonth(post.date, lang), posts: [] });
			}
			groups.at(-1)!.posts.push(post);
		}
		return groups;
	});
</script>

<PageMeta title={t.nav.blog} description={t.blogIntro} />
<PageTitle title={t.nav.blog} sentence={t.blogIntro} />

<div class="months">
	<ContentsLayout label={t.months} sections={months}>
		{#each months as month (month.id)}
			<section id={month.id}>
				<h2>{month.title}</h2>
				<ul>
					{#each month.posts as post (post.slug)}
						<li>
							<a href={href(lang, 'blog', post.slug)}>
								<time datetime={post.date}>{Number(post.date.slice(8, 10))}</time>
								<span class="what">
									<strong>{post.title}</strong>
									<span>{post.summary}</span>
								</span>
								<span class="author">{post.authorName}</span>
							</a>
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</ContentsLayout>
</div>

<style>
	.months {
		--page-top: 0.5rem;
		--section-gap: 3rem;
	}
	ul {
		margin: 0;
		padding: 0;
		border-bottom: 2px solid var(--border);
		list-style: none;
	}
	a {
		display: flex;
		align-items: baseline;
		gap: 1.5rem;
		padding-block: 0.8rem;
		border-top: 2px solid var(--border);
		color: var(--text);
		text-decoration: none;
	}
	/* The page is white, so its negative is black. */
	a:is(:hover, :focus-visible) {
		padding-inline: 1rem;
		background: var(--text);
		color: var(--bg);
	}
	time {
		flex: none;
		width: 2.2em;
		font-size: 1.375rem;
		font-weight: 900;
	}
	.what {
		flex: 1;
	}
	.what > * {
		display: block;
	}
	strong {
		font-size: 1.375rem;
		font-weight: 800;
		line-height: 1.2;
	}
	.author {
		font-size: 0.9375rem;
	}

	@media (max-width: 48rem) {
		a {
			gap: 0.9rem;
		}
		.author {
			display: none;
		}
	}
</style>
