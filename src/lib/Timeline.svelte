<script lang="ts">
	import type { Component } from 'svelte';
	import { cn } from '#lib/utils.js';

	interface Item {
		period: string;
		title: string;
		text: string;
		icon: Component;
		link?: { href: string; label: string };
	}
	let { items }: { items: Item[] } = $props();
</script>

<!-- One column on a phone, alternating sides of the line from md up -->
<ol
	class="before:bg-primary relative flex flex-col gap-8 before:absolute before:inset-y-0 before:left-5 before:w-0.5 before:-translate-x-1/2 md:gap-2 md:before:left-1/2"
>
	{#each items as item, i (item.title)}
		<li class="timeline-item relative pl-16 md:grid md:grid-cols-2 md:gap-x-24 md:pl-0">
			<span
				class="bg-primary text-primary-foreground ring-background absolute top-4 left-5 grid size-10 -translate-x-1/2 place-items-center rounded-full ring-4 md:left-1/2"
			>
				<item.icon class="size-5" aria-hidden="true" />
			</span>
			<div
				class={cn('bg-muted border-border rounded-lg border p-6', i % 2 === 1 && 'md:col-start-2')}
			>
				<p class="text-primary font-medium">{item.period}</p>
				<h3 class="mt-1 text-xl font-semibold tracking-tight">{item.title}</h3>
				<p class="mt-2">{item.text}</p>
				{#if item.link}
					<p class="mt-3">
						<a class="text-primary font-medium underline underline-offset-4" href={item.link.href}>
							{item.link.label}
						</a>
					</p>
				{/if}
			</div>
		</li>
	{/each}
</ol>
