<script lang="ts">
	import ContentsLayout from '#lib/components/ContentsLayout.svelte';
	import Highlights from '#lib/components/Highlights.svelte';
	import LoadingScreen from '#lib/components/LoadingScreen.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import RowList from '#lib/components/RowList.svelte';
	import { href } from '#lib/href.ts';
	import { formatDate, messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const lang = $derived(params.lang);
	const t = $derived(messages[lang]);

	const sections = $derived([
		{ id: 'projects', title: t.nav.projects },
		{ id: 'posts', title: t.home.latest }
	]);
	const slides = $derived(
		data.highlights.map(({ kind, slug, ...slide }) => ({
			...slide,
			href: href(lang, kind, slug),
			label: t.home.kinds[kind]
		}))
	);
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

<LoadingScreen intro />
<h1>PIBI</h1>
<Highlights
	{slides}
	labels={{ ...t.home.highlights, more: t.project.more, website: t.project.website }}
/>

<ContentsLayout label={t.home.contents} {sections}>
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
</ContentsLayout>

<style>
	/* Only for screen readers and search engines: the name is already in the top bar. */
	h1 {
		position: absolute;
		clip-path: inset(50%);
		width: 1px;
		height: 1px;
		margin: 0;
		overflow: hidden;
	}
</style>
