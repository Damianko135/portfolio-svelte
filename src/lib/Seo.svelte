<script lang="ts">
	import { page } from '$app/state';
	import {
		baseLocale,
		deLocalizeUrl,
		getLocale,
		locales,
		localizeUrl
	} from '#lib/paraglide/runtime.js';

	interface Props {
		title: string;
		description: string;
		type?: 'website' | 'profile' | 'article';
	}

	let { title, description, type = 'website' }: Props = $props();

	const ORIGIN = 'https://dkorver.nl';
	const image = `${ORIGIN}/og.png`;

	const base = $derived(new URL(deLocalizeUrl(page.url).pathname, ORIGIN));
	// SvelteKit redirects /en/ to /en, so point there directly
	const hrefFor = (locale: (typeof locales)[number]) =>
		localizeUrl(base, { locale }).href.replace(/\/en\/$/, '/en');
	const canonical = $derived(hrefFor(getLocale()));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#each locales as locale (locale)}
		<link rel="alternate" hreflang={locale} href={hrefFor(locale)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={hrefFor(baseLocale)} />

	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content={type} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
</svelte:head>
