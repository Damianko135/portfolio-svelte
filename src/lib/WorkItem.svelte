<script lang="ts">
	import type { Component } from 'svelte';
	import { newTab } from '#lib/utils.js';

	interface Props {
		name: string;
		description: string;
		tools: string;
		icon: Component;
		href?: string;
	}
	let { name, description, tools, icon: Icon, href }: Props = $props();
</script>

<li class="grid gap-x-12 gap-y-1 py-6 md:grid-cols-[14rem_1fr]">
	<h3 class="flex items-center gap-3 self-start text-lg font-semibold">
		<span class="bg-muted text-primary grid size-10 shrink-0 place-items-center rounded-md">
			<Icon class="size-5" aria-hidden="true" />
		</span>
		{#if href}
			<a class="hover:text-primary underline underline-offset-4" {href} {...newTab(href)}>{name}</a>
		{:else}
			{name}
		{/if}
	</h3>
	<div>
		<p class="max-w-[60ch]">{description}</p>
		<p class="text-muted-foreground mt-1">{tools}</p>
	</div>
</li>
