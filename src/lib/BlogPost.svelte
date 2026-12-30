<script lang="ts">
	import type { Component } from 'svelte';
	import Seo from '#lib/Seo.svelte';
	import { posts, type Slug } from '#lib/posts.js';
	import { getLocale } from '#lib/paraglide/runtime.js';

	let { slug, nl, en }: { slug: Slug; nl: Component; en: Component } = $props();

	const post = $derived(posts.find((p) => p.slug === slug)!);
	const Body = $derived(getLocale() === 'nl' ? nl : en);
</script>

<Seo title="{post.title()} - Damian Korver" description={post.summary()} type="article" />

<article class="mx-auto max-w-5xl px-5 pt-14 pb-24 md:pt-20">
	<header class="mb-12">
		<h1
			class="max-w-[20ch] text-4xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance md:text-5xl"
		>
			{post.title()}
		</h1>
		<p class="text-muted-foreground mt-5">{post.date()}</p>
	</header>
	<div class="post"><Body /></div>
</article>
