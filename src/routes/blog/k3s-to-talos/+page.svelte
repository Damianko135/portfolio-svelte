<script lang="ts">
	import { Seo } from '#lib';
	import Nl from '#lib/blog/k3s-to-talos/nl.svelte';
	import En from '#lib/blog/k3s-to-talos/en.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';

	const Post = getLocale() === 'nl' ? Nl : En;
</script>

<Seo
	title="{m.post_talos_title()} - Damian Korver"
	description={m.post_talos_summary()}
	type="article"
/>

<article class="mx-auto max-w-5xl px-5 pt-14 pb-24 md:pt-20">
	<header class="mb-12">
		<h1
			class="max-w-[20ch] text-4xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance md:text-5xl"
		>
			{m.post_talos_title()}
		</h1>
		<p class="text-muted-foreground mt-5 max-w-[58ch] text-xl text-pretty">
			{m.post_talos_summary()}
		</p>
		<p class="text-muted-foreground mt-5">{m.post_talos_date()}</p>
	</header>
	<div class="post"><Post /></div>
</article>
