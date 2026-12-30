<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, locales, localizeUrl } from '#lib/paraglide/runtime.js';
	import { cn } from '#lib/utils.js';
	import * as m from '#lib/paraglide/messages.js';

	const names = { nl: 'Nederlands', en: 'English' };
	// Absolute, so a path like //example.com cannot turn into a link to another site
	const hrefFor = (locale: (typeof locales)[number]) => {
		const url = localizeUrl(page.url, { locale });
		return page.url.origin + url.pathname;
	};
</script>

<!-- Full page load: the texts are read once, when a page is created -->
<div role="group" aria-label={m.ui_language_select()} class="flex text-sm" data-sveltekit-reload>
	{#each locales as locale (locale)}
		<a
			href={hrefFor(locale)}
			lang={locale}
			hreflang={locale}
			aria-label={names[locale]}
			aria-current={locale === getLocale() ? 'true' : undefined}
			class={cn(
				'flex min-h-11 min-w-11 items-center justify-center uppercase underline-offset-4 md:min-h-9 md:min-w-9',
				locale === getLocale()
					? 'text-foreground font-semibold'
					: 'text-muted-foreground hover:text-foreground hover:underline'
			)}
		>
			{locale}
		</a>
	{/each}
</div>
