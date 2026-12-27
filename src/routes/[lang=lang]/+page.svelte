<script lang="ts">
	import { slides } from '../../content/home.ts';
	import Contents from '#lib/components/Contents.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import MemberCard from '#lib/components/MemberCard.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import RowList from '#lib/components/RowList.svelte';
	import { href } from '#lib/href.ts';
	import { formatDate, messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const lang = $derived(params.lang);
	const t = $derived(messages[lang]);

	const sections = $derived([
		...t.home.intro.map(({ id, title }) => ({ id, title })),
		{ id: 'projects', title: t.nav.projects },
		{ id: 'posts', title: t.home.latest },
		{ id: 'members', title: t.nav.members }
	]);
	const projects = $derived(
		data.projects.map((project) => ({
			href: href(lang, 'projects', project.slug),
			title: project.title,
			note: t.project.status[project.status]
		}))
	);
	const posts = $derived(
		data.posts.map((post) => ({
			href: href(lang, 'blog', post.slug),
			title: post.title,
			note: formatDate(post.date, lang)
		}))
	);
</script>

<PageMeta description={t.tagline} />

<Hero {slides} phrase={t.home.phrase} labels={t.home.photos} target="#{sections[0].id}" />

<div class="page">
	<Contents label={t.home.contents} {sections} />

	<div class="sections">
		{#each t.home.intro as part (part.id)}
			<section id={part.id}>
				<h2>{part.title}</h2>
				<p class="lead">{part.lead}</p>
				<p class="text">{part.text}</p>
			</section>
		{/each}

		<section id="projects">
			<h2>{t.nav.projects}</h2>
			<RowList rows={projects} large />
			<p><a href={href(lang, 'projects')}>{t.home.allProjects}</a></p>
		</section>

		<section id="posts">
			<h2>{t.home.latest}</h2>
			<RowList rows={posts} />
			<p><a href={href(lang, 'blog')}>{t.home.allPosts}</a></p>
		</section>

		<section id="members">
			<h2>{t.nav.members}</h2>
			<ul class="grid">
				{#each data.members as member (member.id)}
					<li><MemberCard {member} {lang} /></li>
				{/each}
			</ul>
		</section>
	</div>
</div>

<style>
	.page {
		display: grid;
		grid-template-columns: 13rem minmax(0, 52rem);
		gap: clamp(2rem, 6vw, 7rem);
		padding: 3rem var(--page-side) 0;
	}
	section {
		padding-bottom: 7rem;
		scroll-margin-top: calc(var(--bar-stuck) + 3rem);
	}
	section:last-child {
		padding-bottom: var(--space-l);
	}
	h2 {
		margin: 0 0 1.25rem;
		font-size: 1.125rem;
	}
	.lead {
		margin: 0;
		font-size: clamp(1.75rem, 3.6vw, 3.25rem);
		font-weight: 800;
		line-height: 1.18;
		letter-spacing: -0.025em;
	}
	.text {
		max-width: 36rem;
		margin: 1.5rem 0 0;
		font-size: 1.25rem;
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
		section {
			padding-bottom: 5rem;
			scroll-margin-top: calc(var(--bar-stuck) + 5rem);
		}
	}
</style>
