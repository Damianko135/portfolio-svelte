<script lang="ts">
	import '../app.css';
	import Header from '#lib/Header.svelte';
	import Footer from '#lib/Footer.svelte';

	let { children }: { children?: import('svelte').Snippet } = $props();
</script>

<div class="flex min-h-screen flex-col">
	<Header />
	<main class="relative flex-1">{@render children?.()}</main>
	<Footer />
</div>
