<script lang="ts">
	import { Seo } from '#lib';
	import GitTree, { type Branch, type Commit } from '#lib/GitTree.svelte';
	import { newTab } from '#lib/utils.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const homelab = 'https://github.com/Damianko135/homelab';

	const study = m.about_branch_study();
	const internship = m.about_branch_internship();

	const commits: Commit[] = [
		{
			branch: 'main',
			period: m.about_tree_planned(),
			title: m.about_tree_merge(),
			text: m.about_tree_merge_desc(),
			planned: true,
			merges: study
		},
		{
			branch: internship,
			period: m.about_tree_now(),
			title: m.work_internship(),
			text: m.about_tree_internship_desc()
		},
		{
			branch: study,
			period: m.about_tree_december(),
			title: m.about_tree_talos(),
			merges: 'git-platform',
			link: { href: localizeHref('/blog/k3s-to-talos'), label: m.home_platform_post() }
		},
		{
			branch: 'hephaistos',
			period: '2026',
			title: m.about_tree_hephaistos(),
			link: { href: 'https://github.com/hephaistos-rs', label: m.about_on_github() }
		},
		{
			branch: 'git-platform',
			period: '2026',
			title: m.about_tree_platform()
		},
		{
			branch: 'gopteran',
			period: '2025',
			title: m.about_tree_gopteran(),
			link: { href: 'https://gopteran.dev', label: 'gopteran.dev' }
		},
		{
			branch: 'kamur',
			period: '2025',
			title: m.about_tree_kamur(),
			link: { href: 'https://kamur.nl', label: 'kamur.nl' }
		},
		{
			branch: 'tandem-it',
			period: '2024',
			title: m.about_tree_tandem(),
			link: { href: 'https://www.tandem-it.nl', label: 'tandem-it.nl' }
		},
		{
			branch: 'homelab',
			period: '2024',
			title: m.about_tree_homelab(),
			link: { href: homelab, label: m.about_on_github() }
		},
		{
			branch: study,
			period: '2023',
			title: m.about_tree_study()
		},
		{
			branch: 'main',
			period: '2022',
			title: m.about_tree_start()
		}
	];

	// Oldest branches on the outside, so the lines do not cross
	const branches: Branch[] = [
		{ name: 'homelab', from: 'main', color: 'var(--branch-4)' },
		{ name: 'kamur', from: 'main', color: 'var(--branch-6)' },
		{ name: 'gopteran', from: 'main', color: 'var(--branch-7)' },
		{ name: 'hephaistos', from: 'main', color: 'var(--branch-5)' },
		{ name: 'main', color: 'var(--primary)' },
		{ name: study, from: 'main', color: 'var(--branch-1)' },
		{ name: internship, from: study, color: 'var(--foreground)' },
		{ name: 'git-platform', from: study, color: 'var(--branch-3)' },
		{ name: 'tandem-it', from: study, color: 'var(--branch-2)' }
	];
</script>

<Seo title={m.about_title()} description={m.about_meta_description()} type="profile" />

<div class="mx-auto max-w-5xl px-5 pt-14 pb-24 md:pt-20">
	<div class="grid items-center gap-10 md:grid-cols-[1fr_18rem] md:gap-16">
		<div>
			<h1 class="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{m.about_heading()}</h1>
			<div class="mt-8 flex max-w-[65ch] flex-col gap-5 text-lg">
				<p>{m.about_story_p1()}</p>
				<p>{m.about_story_p2()}</p>
				<p>
					{m.about_story_p3()}
					<a
						class="text-primary font-medium underline underline-offset-4"
						href={homelab}
						{...newTab(homelab)}
					>
						{m.about_homelab_link()}
					</a>.
				</p>
			</div>
		</div>
		<img
			src="/avatar.webp"
			alt={m.about_portrait_alt()}
			width="460"
			height="460"
			class="border-border w-48 rounded-lg border max-md:order-first md:w-full"
		/>
	</div>

	<section class="mt-24">
		<h2 class="mb-10 text-3xl font-semibold tracking-tight">
			{m.about_my_journey()}
		</h2>
		<GitTree {branches} {commits} />
	</section>
</div>
