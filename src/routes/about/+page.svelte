<script lang="ts">
	import BriefcaseIcon from '@lucide/svelte/icons/briefcase';
	import GitBranchIcon from '@lucide/svelte/icons/git-branch';
	import GraduationCapIcon from '@lucide/svelte/icons/graduation-cap';
	import HammerIcon from '@lucide/svelte/icons/hammer';
	import ServerIcon from '@lucide/svelte/icons/server';
	import ShieldIcon from '@lucide/svelte/icons/shield';
	import UsersIcon from '@lucide/svelte/icons/users';
	import { Seo } from '#lib';
	import Timeline from '#lib/Timeline.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const homelab = 'https://github.com/Damianko135/homelab';

	const timeline = [
		{
			period: m.about_timeline_now(),
			title: m.work_internship(),
			text: m.about_timeline_internship_desc(),
			icon: BriefcaseIcon
		},
		{
			period: '2026',
			title: m.work_platform(),
			text: m.about_timeline_platform_desc(),
			icon: GitBranchIcon,
			link: { href: localizeHref('/blog/k3s-to-talos'), label: m.home_platform_post() }
		},
		{
			period: '2026',
			title: 'Hephaistos',
			text: m.about_timeline_hephaistos_desc(),
			icon: HammerIcon,
			link: { href: 'https://github.com/hephaistos-rs', label: m.about_on_github() }
		},
		{
			period: '2024',
			title: 'Tandem IT',
			text: m.about_timeline_tandem_desc(),
			icon: UsersIcon,
			link: { href: 'https://www.tandem-it.nl', label: 'tandem-it.nl' }
		},
		{
			period: '2024',
			title: m.about_timeline_homelab(),
			text: m.about_timeline_homelab_desc(),
			icon: ServerIcon,
			link: { href: homelab, label: m.about_on_github() }
		},
		{
			period: '2023',
			title: 'Cyber Security & Cloud',
			text: m.about_timeline_study_desc(),
			icon: GraduationCapIcon
		},
		{
			period: '2022',
			title: m.about_timeline_start(),
			text: m.about_timeline_start_desc(),
			icon: ShieldIcon
		}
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
					<a class="text-primary font-medium underline underline-offset-4" href={homelab}>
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
		<h2 class="mb-10 text-3xl font-semibold tracking-tight md:text-center">
			{m.about_my_journey()}
		</h2>
		<Timeline items={timeline} />
	</section>
</div>
