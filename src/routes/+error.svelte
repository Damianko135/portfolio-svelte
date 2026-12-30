<script lang="ts">
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const heading = $derived(
		page.status === 404 ? m.error_404_heading() : m.error_something_went_wrong()
	);
</script>

<svelte:head>
	<title>{heading} - Damian Korver</title>
</svelte:head>

<div class="mx-auto max-w-5xl px-5 py-20 md:py-28">
	<h1 class="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{heading}</h1>
	<p class="text-muted-foreground mt-4 text-lg">
		{page.status === 404 ? m.error_404_description() : m.error_unexpected()}
	</p>
	{#if page.status >= 500 && page.error?.errorId}
		<p class="text-muted-foreground mt-4 text-sm">
			{m.error_id_label()}: <code class="text-foreground font-mono">{page.error.errorId}</code>
		</p>
	{/if}
	<Button href={localizeHref('/')} size="lg" class="mt-8 px-4">{m.error_go_home()}</Button>
</div>
