<script lang="ts">
	import logo from '#lib/assets/logo.png';
	import MemberCard from '#lib/components/MemberCard.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PostList from '#lib/components/PostList.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { href } from '#lib/href.ts';
	import { messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const lang = $derived(params.lang);
	const t = $derived(messages[lang]);
</script>

<PageMeta description={t.tagline} />

<h1><img src={logo} alt="PIBI" width="385" height="232" /></h1>
<p>{t.tagline}</p>

<section>
	<h2>{t.home.featured}</h2>
	<ul class="grid">
		{#each data.projects as project (project.slug)}
			<li><ProjectCard {project} /></li>
		{/each}
	</ul>
	<a href={href(lang, 'projects')}>{t.home.allProjects}</a>
</section>

<section>
	<h2>{t.home.latest}</h2>
	<PostList posts={data.posts} />
	<a href={href(lang, 'blog')}>{t.home.allPosts}</a>
</section>

<section>
	<h2>{t.nav.members}</h2>
	<ul class="grid">
		{#each data.members as member (member.id)}
			<li><MemberCard {member} {lang} /></li>
		{/each}
	</ul>
</section>

<style>
	section {
		margin-top: var(--space-xl);
	}
</style>
