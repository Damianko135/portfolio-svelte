<script lang="ts">
	import Drawing from '#lib/Drawing.svelte';

	type Part = 'k3s-start' | 'k3s-infra' | 'talos-infra' | 'talos-apps';
	let { parts = ['talos-infra', 'talos-apps'] }: { parts?: Part[] } = $props();
</script>

<!-- The Git platform. The home page shows it as it runs now, the post follows the story -->
<div class="breakout space-y-8">
	{#each parts as name (name)}
		<Drawing {name} big />
	{/each}
</div>
