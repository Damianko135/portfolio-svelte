<script lang="ts">
	import { onMount } from 'svelte';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import SunIcon from '@lucide/svelte/icons/sun';
	import { Button } from '#lib/components/ui/button/index.js';
	import { theme } from './theme.svelte.ts';
	import * as m from '#lib/paraglide/messages.js';

	onMount(() => theme.sync());
</script>

<Button
	variant="ghost"
	size="icon"
	class="max-md:size-11"
	aria-label={m.ui_theme_toggle()}
	aria-pressed={theme.dark}
	onclick={() => theme.set(!theme.dark)}
>
	{#if theme.dark}<SunIcon />{:else}<MoonIcon />{/if}
</Button>
