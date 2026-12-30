<script lang="ts">
	import * as m from '#lib/paraglide/messages.js';

	const links = [
		{ name: 'contact@dkorver.nl', url: 'mailto:contact@dkorver.nl' },
		{ name: 'GitHub', url: 'https://github.com/Damianko135' },
		{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/dkorver/' },
		{ name: m.footer_source(), url: 'https://github.com/Damianko135/portfolio-svelte' }
	];
</script>

<footer class="border-border bg-background border-t">
	<div
		class="text-muted-foreground mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 sm:flex-row sm:justify-between"
	>
		<p>&copy; {new Date().getFullYear()} {m.header_name()}</p>
		<ul class="flex flex-wrap gap-x-6 gap-y-2">
			{#each links as link (link.url)}
				<li>
					<a class="hover:text-foreground underline underline-offset-4" href={link.url}>
						{link.name}
					</a>
				</li>
			{/each}
		</ul>
	</div>
</footer>
