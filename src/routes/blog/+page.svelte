<script lang="ts">
	import { Seo } from '#lib';
	import { posts } from '#lib/posts.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
</script>

<Seo title={m.blog_title()} description={m.blog_meta_description()} />

<div class="mx-auto max-w-5xl px-5 pt-14 pb-24 md:pt-20">
	<h1 class="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{m.blog_heading()}</h1>
	<ul class="border-border mt-12 border-y">
		{#each posts as post (post.slug)}
			<li
				class="border-border grid gap-x-12 gap-y-2 border-t py-7 first:border-t-0 md:grid-cols-[14rem_1fr]"
			>
				<p class="text-muted-foreground">{post.date()}</p>
				<div>
					<h2 class="text-2xl font-semibold tracking-tight">
						<a
							class="hover:text-primary underline underline-offset-4"
							href={localizeHref(`/blog/${post.slug}`)}
						>
							{post.title()}
						</a>
					</h2>
					<p class="mt-2 max-w-[60ch]">{post.summary()}</p>
				</div>
			</li>
		{/each}
	</ul>
</div>
