<script lang="ts">
	import { Seo } from '#lib';
	import * as m from '#lib/paraglide/messages.js';

	const timeline = [
		{
			period: `2024 - ${m.about_timeline_present()}`,
			title: m.about_timeline_homelab(),
			text: m.about_timeline_homelab_desc()
		},
		{
			period: `2023 - ${m.about_timeline_present()}`,
			title: m.about_timeline_study(),
			text: m.about_timeline_study_desc()
		},
		{
			period: '2022',
			title: m.about_timeline_security(),
			text: m.about_timeline_security_desc()
		}
	];
</script>

<Seo title={m.about_title()} description={m.about_meta_description()} type="profile" />

<div class="mx-auto max-w-5xl px-5 pt-14 pb-24 md:pt-20">
	<h1 class="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{m.about_heading()}</h1>
	<div class="mt-8 flex max-w-[65ch] flex-col gap-5 text-lg">
		<p>{m.about_story_p1()}</p>
		<p>{m.about_story_p2()}</p>
		<p>{m.about_story_p3()}</p>
	</div>

	<section class="mt-20">
		<h2 class="text-2xl font-semibold tracking-tight">{m.about_my_journey()}</h2>
		<ol class="divide-border border-border mt-5 divide-y border-y">
			{#each timeline as item (item.title)}
				<li class="grid gap-x-12 gap-y-1 py-6 md:grid-cols-[14rem_1fr]">
					<p class="text-muted-foreground">{item.period}</p>
					<div>
						<h3 class="text-lg font-semibold">{item.title}</h3>
						<p class="mt-1 max-w-[60ch]">{item.text}</p>
					</div>
				</li>
			{/each}
		</ol>
	</section>
</div>
