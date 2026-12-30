<script lang="ts">
	import { onMount } from 'svelte';
	import { Switch } from '@skeletonlabs/skeleton-svelte';
	import Icon from './Icon.svelte';
	import { theme } from './theme.svelte.ts';
	import * as m from '#lib/paraglide/messages.js';

	onMount(() => theme.sync());
</script>

<Switch checked={theme.dark} onCheckedChange={(event) => theme.set(event.checked)}>
	<Switch.Control>
		<Switch.Thumb class="text-surface-700 flex items-center justify-center">
			<Icon icon={theme.dark ? 'mdi:weather-night' : 'mdi:weather-sunny'} class="h-3 w-3" />
		</Switch.Thumb>
	</Switch.Control>
	<Switch.Label class="sr-only">{m.ui_theme_toggle()}</Switch.Label>
	<Switch.HiddenInput />
</Switch>
