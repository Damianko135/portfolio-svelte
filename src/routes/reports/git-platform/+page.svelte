<script lang="ts">
	import { Seo } from '#lib';
	import Nl from '#lib/reports/git-platform/nl.svelte';
	import En from '#lib/reports/git-platform/en.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';

	const Report = getLocale() === 'nl' ? Nl : En;
</script>

<Seo title="{m.report_git_title()} - Damian Korver" description={m.report_git_summary()} />

<article class="mx-auto max-w-5xl px-5 pt-14 pb-24 md:pt-20">
	<header class="mb-12">
		<h1
			class="max-w-[20ch] text-4xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance md:text-5xl"
		>
			{m.report_git_title()}
		</h1>
		<p class="text-muted-foreground mt-5 max-w-[58ch] text-xl text-pretty">
			{m.report_git_summary()}
		</p>
		<p class="text-muted-foreground mt-5">Damian Korver, {m.report_date()}</p>
	</header>
	<div class="report"><Report /></div>
</article>
