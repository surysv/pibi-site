<script lang="ts">
	import PageMeta from '#lib/components/PageMeta.svelte';
	import { messages } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { params }: PageProps = $props();
	const t = $derived(messages[params.lang].about);
</script>

<PageMeta title={t.title} />

<h1>{t.title}</h1>
<p>{t.body}</p>

<h2 id="contact">{t.contact}</h2>
<p>{t.contactBody}</p>
