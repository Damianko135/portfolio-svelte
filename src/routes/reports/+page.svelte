<script lang="ts">
	import { Seo } from '#lib';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
</script>

<Seo title={m.reports_title()} description={m.reports_meta_description()} />

<div class="mx-auto max-w-5xl px-5 pt-14 pb-24 md:pt-20">
	<h1 class="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{m.reports_heading()}</h1>
	<p class="text-muted-foreground mt-4 max-w-[58ch] text-lg">{m.reports_intro()}</p>
	<ul class="border-border mt-12 border-y">
		<li class="grid gap-x-12 gap-y-2 py-7 md:grid-cols-[14rem_1fr]">
			<p class="text-muted-foreground">{m.report_date()}</p>
			<div>
				<h2 class="text-2xl font-semibold tracking-tight">
					<a
						class="hover:text-primary underline underline-offset-4"
						href={localizeHref('/reports/git-platform')}
					>
						{m.report_git_title()}
					</a>
				</h2>
				<p class="mt-2 max-w-[60ch]">{m.report_git_summary()}</p>
			</div>
		</li>
	</ul>
</div>
