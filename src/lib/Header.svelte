<script lang="ts">
	import { page } from '$app/state';
	import ThemeToggle from './ThemeToggle.svelte';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import { cn } from '#lib/utils.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const links = [
		{ name: m.nav_work(), url: localizeHref('/projects') },
		{ name: m.nav_blog(), url: localizeHref('/blog') },
		{ name: m.nav_about(), url: localizeHref('/about') },
		{ name: m.nav_contact(), url: localizeHref('/contact') }
	];

	const isCurrent = (url: string) =>
		page.url.pathname === url || page.url.pathname.startsWith(`${url}/`);
</script>

<header class="border-border bg-background border-b">
	<div
		class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-2 px-5 py-3 md:flex-nowrap md:gap-x-8"
	>
		<a
			href={localizeHref('/')}
			class="flex items-center gap-3 py-2 text-lg font-semibold tracking-tight"
		>
			<img src="/avatar-small.webp" alt="" width="36" height="36" class="size-9 rounded-full" />
			{m.header_name()}
		</a>
		<nav
			aria-label={m.ui_nav_main()}
			class="order-last -mx-2 w-full md:order-0 md:ml-auto md:w-auto"
		>
			<ul class="flex flex-wrap">
				{#each links as link (link.url)}
					<li>
						<a
							href={link.url}
							aria-current={isCurrent(link.url) ? 'page' : undefined}
							class={cn(
								'block px-2 py-2 decoration-2 underline-offset-8 md:px-3',
								isCurrent(link.url)
									? 'text-foreground decoration-primary underline'
									: 'text-muted-foreground hover:text-foreground'
							)}
						>
							{link.name}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<div class="-mr-3 flex items-center md:-mr-2 md:gap-1">
			<LanguageSwitcher />
			<ThemeToggle />
		</div>
	</div>
</header>
