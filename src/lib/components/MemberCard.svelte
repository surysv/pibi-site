<script lang="ts">
	import { messages, type Lang } from '#lib/i18n/index.ts';
	import type { Member } from '#lib/types.ts';

	let { member, lang }: { member: Member; lang: Lang } = $props();
	const t = $derived(messages[lang].member);
</script>

<article class="card">
	<h3>{member.name}</h3>
	<p class="muted">{member.role[lang]}</p>
	<p>{member.bio[lang]}</p>
	{#if member.links.length}
		<ul>
			{#each member.links as link (link.url)}
				<li><a href={link.url}>{link.label}</a></li>
			{/each}
		</ul>
	{/if}
	<!-- No href on purpose: profile pages do not exist yet. -->
	<!-- svelte-ignore a11y_missing_attribute -->
	<a class="more muted" role="link" aria-disabled="true" title={t.soon}>{t.more} {member.name}</a>
</article>

<style>
	.more {
		cursor: not-allowed;
		text-decoration: underline dotted;
	}
</style>
