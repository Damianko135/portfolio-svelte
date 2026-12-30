<script lang="ts">
	interface Props {
		name: string;
		description: string;
		tools: string;
		href?: string;
	}
	let { name, description, tools, href }: Props = $props();
</script>

<li class="grid gap-x-12 gap-y-1 py-6 md:grid-cols-[14rem_1fr]">
	<h3 class="text-lg font-semibold">
		{#if href}
			<a class="hover:text-primary underline underline-offset-4" {href}>{name}</a>
		{:else}
			{name}
		{/if}
	</h3>
	<div>
		<p class="max-w-[60ch]">{description}</p>
		<p class="text-muted-foreground mt-1">{tools}</p>
	</div>
</li>
