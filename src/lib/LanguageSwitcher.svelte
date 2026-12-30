<script lang="ts">
	import { page } from '$app/state';
	import { deLocalizeHref, getLocale, locales, localizeHref } from '#lib/paraglide/runtime.js';
	import { cn } from '#lib/utils.js';
	import * as m from '#lib/paraglide/messages.js';

	const names = { nl: 'Nederlands', en: 'English' };
	const base = $derived(deLocalizeHref(page.url.pathname));
</script>

<!-- Full page load: the texts are read once, when a page is created -->
<div role="group" aria-label={m.ui_language_select()} class="flex text-sm" data-sveltekit-reload>
	{#each locales as locale (locale)}
		<a
			href={localizeHref(base, { locale })}
			lang={locale}
			hreflang={locale}
			aria-label={names[locale]}
			aria-current={locale === getLocale() ? 'true' : undefined}
			class={cn(
				'px-2 py-2 uppercase underline-offset-4',
				locale === getLocale()
					? 'text-foreground font-semibold'
					: 'text-muted-foreground hover:text-foreground hover:underline'
			)}
		>
			{locale}
		</a>
	{/each}
</div>
