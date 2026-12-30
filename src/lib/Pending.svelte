<script lang="ts">
	// Marks text that only Damian can supply. Must be gone before this goes live.
	import * as m from '#lib/paraglide/messages.js';

	let { children }: { children: import('svelte').Snippet } = $props();
</script>

<p
	data-pending
	class="border-primary text-foreground max-w-[65ch] rounded-md border border-dashed p-4 text-base"
>
	<strong class="text-primary font-semibold">{m.pending_label()}</strong>
	{@render children()}
</p>
