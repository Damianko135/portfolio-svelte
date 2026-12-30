<script lang="ts">
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import { Icon } from '#lib';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	let links = [
		{ name: m.nav_home(), url: localizeHref('/') },
		{ name: m.nav_about(), url: localizeHref('/about') },
		{ name: m.nav_projects(), url: localizeHref('/projects') },
		{ name: m.nav_contact(), url: localizeHref('/contact') }
	];

	let currentPath = $derived(page.url.pathname);
	let isScrolled = $state(false);
	let mobileMenuOpen = $state(false);
	const mobileMenuId = 'mobile-navigation-menu';

	let header: HTMLElement;
	let menuButton: HTMLButtonElement;

	function handleKeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !mobileMenuOpen) return;
		mobileMenuOpen = false;
		menuButton.focus();
	}

	function handleClick(event: MouseEvent) {
		if (mobileMenuOpen && !header.contains(event.target as Node)) mobileMenuOpen = false;
	}

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	onMount(() => {
		let rafId = 0;
		const handleScroll = () => {
			if (rafId !== 0) return;
			rafId = window.requestAnimationFrame(() => {
				isScrolled = window.scrollY > 20;
				rafId = 0;
			});
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => {
			window.removeEventListener('scroll', handleScroll);
			if (rafId !== 0) {
				window.cancelAnimationFrame(rafId);
			}
		};
	});
</script>

<svelte:window onkeydown={handleKeydown} onclick={handleClick} />

<header
	bind:this={header}
	class="sticky top-0 z-50 {isScrolled
		? 'bg-surface-50/95 dark:bg-surface-900/95 shadow-lg backdrop-blur-md'
		: 'bg-transparent'}"
>
	<div class="container mx-auto px-4">
		<div class="flex items-center justify-between py-4">
			<!-- Logo -->
			<a href={localizeHref('/')} aria-label={m.ui_home_link()} class="flex items-center space-x-2">
				<div
					class="from-primary-500 to-secondary-500 flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br"
				>
					<span class="text-lg font-bold text-white">DK</span>
				</div>
				<span
					class="from-primary-600 to-secondary-600 dark:from-primary-300 dark:to-secondary-300 hidden bg-linear-to-r bg-clip-text text-xl font-bold whitespace-nowrap text-transparent min-[440px]:inline"
				>
					{m.header_name()}
				</span>
			</a>

			<!-- Desktop Navigation -->
			<div class="hidden items-center space-x-6 md:flex">
				<nav aria-label={m.ui_nav_main()}>
					<ul class="flex space-x-1">
						{#each links as link (link.url)}
							<li>
								<a
									class="rounded-lg px-4 py-2 {link.url === currentPath
										? 'from-primary-500 to-secondary-500 bg-linear-to-r text-white shadow-md'
										: 'hover:bg-surface-200 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300'}"
									href={link.url}
									aria-current={link.url === currentPath ? 'page' : undefined}
								>
									{link.name}
								</a>
							</li>
						{/each}
					</ul>
				</nav>

				<div class="flex items-center space-x-2">
					<LanguageSwitcher />
					<ThemeToggle />
				</div>
			</div>

			<!-- Mobile Menu Button -->
			<div class="flex items-center space-x-2 md:hidden">
				<LanguageSwitcher />
				<ThemeToggle />
				<button
					bind:this={menuButton}
					class="hover:bg-surface-200 dark:hover:bg-surface-700 rounded-lg p-2"
					onclick={toggleMobileMenu}
					aria-label={m.ui_mobile_menu_toggle()}
					aria-controls={mobileMenuId}
					aria-expanded={mobileMenuOpen}
				>
					{#if mobileMenuOpen}
						<Icon icon="mdi:close" class="h-6 w-6" />
					{:else}
						<Icon icon="mdi:menu" class="h-6 w-6" />
					{/if}
				</button>
			</div>
		</div>

		<!-- Mobile Menu -->
		{#if mobileMenuOpen}
			<div
				id={mobileMenuId}
				class="border-surface-300 dark:border-surface-600 mt-4 border-t pt-4 pb-4 md:hidden"
			>
				<nav aria-label={m.ui_nav_mobile()}>
					<ul class="space-y-2">
						{#each links as link (link.url)}
							<li>
								<a
									class="block rounded-lg px-4 py-3 {link.url === currentPath
										? 'from-primary-500 to-secondary-500 bg-linear-to-r text-white shadow-md'
										: 'hover:bg-surface-200 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300'}"
									href={link.url}
									onclick={() => (mobileMenuOpen = false)}
									aria-current={link.url === currentPath ? 'page' : undefined}
								>
									{link.name}
								</a>
							</li>
						{/each}
					</ul>
				</nav>
			</div>
		{/if}
	</div>
</header>
