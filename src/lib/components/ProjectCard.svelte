<script lang="ts">
	import { href } from '#lib/href.ts';
	import { messages } from '#lib/i18n/index.ts';
	import type { Project } from '#lib/types.ts';

	let { project }: { project: Project } = $props();
</script>

<article class="card">
	<h3><a href={href(project.lang, 'projects', project.slug)}>{project.title}</a></h3>
	<p>{project.summary}</p>
	<p class="muted">{messages[project.lang].project.status[project.status]}</p>
</article>
