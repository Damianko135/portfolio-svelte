<script lang="ts">
	import { Seo } from '#lib';
	import WorkItem from '#lib/WorkItem.svelte';
	import { work } from '#lib/work.ts';
	import * as m from '#lib/paraglide/messages.js';

	const items = [
		work.platform(),
		work.lemnos(),
		work.internship(),
		work.tandem(),
		work.kamur(),
		work.gopteran()
	];
</script>

<Seo title={m.projects_title()} description={m.projects_meta_description()} />

<div class="mx-auto max-w-5xl px-5 pt-14 pb-24 md:pt-20">
	<h1 class="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{m.projects_heading()}</h1>
	<p class="text-muted-foreground mt-4 max-w-[58ch] text-lg">{m.projects_intro()}</p>
	<ul class="divide-border border-border mt-12 divide-y border-y">
		{#each items as item (item.name)}<WorkItem {...item} />{/each}
	</ul>
</div>
