<script lang="ts">
	import MemberCard from '#lib/components/MemberCard.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import { messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const title = $derived(messages[params.lang].nav.members);
</script>

<PageMeta {title} />

<h1>{title}</h1>
<ul class="grid">
	{#each data.members as member (member.id)}
		<li><MemberCard {member} lang={params.lang} /></li>
	{/each}
</ul>
