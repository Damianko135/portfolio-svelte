<script lang="ts">
	import '../app.css';
	import Header from '#lib/Header.svelte';
	import Footer from '#lib/Footer.svelte';
	import * as m from '#lib/paraglide/messages.js';

	let { children }: { children?: import('svelte').Snippet } = $props();
</script>

<div class="flex min-h-screen flex-col">
	<a
		href="#main"
		class="bg-primary text-primary-foreground sr-only rounded-md px-4 py-3 font-medium focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:px-4 focus:py-3"
	>
		{m.ui_skip()}
	</a>
	<Header />
	<main id="main" tabindex="-1" class="relative flex-1 outline-none">{@render children?.()}</main>
	<Footer />
</div>
