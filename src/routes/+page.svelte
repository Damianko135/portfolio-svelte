<script lang="ts">
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import { Seo } from '#lib';
	import NetworkDiagram from '#lib/NetworkDiagram.svelte';
	import WorkItem from '#lib/WorkItem.svelte';
	import { work } from '#lib/work.ts';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const post = localizeHref('/blog/k3s-to-talos');
	const platformCode = 'https://github.com/Damianko135/gitea-k3s';

	const otherWork = [work.lemnos(), work.internship(), work.tandem()];

	const skills = [
		{
			what: m.home_skills_k8s(),
			tools: 'K3s, Talos Linux, Argo CD, Helm, Kustomize',
			where: m.home_skills_both()
		},
		{
			what: m.home_skills_iac(),
			tools: 'OpenTofu, Ansible, Proxmox',
			where: m.home_skills_platform()
		},
		{
			what: m.home_skills_net(),
			tools: m.home_skills_net_tools(),
			where: m.home_skills_both()
		},
		{
			what: m.home_skills_web(),
			tools: 'SvelteKit, TypeScript, Docker',
			where: m.home_skills_site()
		},
		{ what: m.home_skills_software(), tools: 'Rust', where: 'Lemnos' }
	];
</script>

<Seo title={m.home_title()} description={m.home_meta_description()} />

<div class="mx-auto max-w-5xl px-5">
	<section class="pt-14 pb-12 md:pt-20 md:pb-14">
		<h1
			class="max-w-[19ch] text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance md:text-6xl"
		>
			{m.home_hero_title()}
		</h1>
		<p class="text-muted-foreground mt-6 max-w-[58ch] text-lg text-pretty">
			{m.home_hero_subtitle()}
		</p>
		<div class="mt-8 flex flex-wrap gap-3">
			<Button href={post} size="lg" class="px-4">
				{m.home_cta_primary()}
				<ArrowRightIcon data-icon="inline-end" />
			</Button>
			<Button href={localizeHref('/contact')} size="lg" variant="outline" class="px-4">
				{m.home_cta_secondary()}
			</Button>
		</div>
	</section>
</div>

<div class="bg-muted border-border border-y">
	<div class="mx-auto max-w-5xl px-5 py-14 md:py-16">
		<figure>
			<NetworkDiagram />
			<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">
				{m.home_diagram_caption()}
			</figcaption>
		</figure>

		<section class="mt-14 md:mt-16">
			<h2 class="max-w-[24ch] text-3xl leading-tight font-semibold tracking-tight text-balance">
				{m.home_platform_heading()}
			</h2>
			<div class="mt-5 grid gap-x-12 gap-y-4 text-lg md:grid-cols-2">
				<p>{m.home_platform_p1()}</p>
				<p>{m.home_platform_p2()}</p>
			</div>
			<p class="mt-6 flex flex-wrap gap-x-8 gap-y-3">
				<a class="text-primary font-medium underline underline-offset-4" href={post}>
					{m.home_platform_post()}
				</a>
				<a class="text-primary font-medium underline underline-offset-4" href={platformCode}>
					{m.home_platform_code()}
				</a>
			</p>
		</section>
	</div>
</div>

<div class="mx-auto max-w-5xl px-5">
	<section class="mt-24">
		<h2 class="text-2xl font-semibold tracking-tight">{m.home_work_heading()}</h2>
		<ul class="divide-border border-border mt-5 divide-y border-y">
			{#each otherWork as item (item.name)}<WorkItem {...item} />{/each}
		</ul>
		<p class="mt-5">
			<a
				class="text-primary font-medium underline underline-offset-4"
				href={localizeHref('/projects')}
			>
				{m.home_work_all()}
			</a>
		</p>
	</section>

	<section class="mt-24">
		<h2 id="skills" class="text-2xl font-semibold tracking-tight">{m.home_skills_heading()}</h2>
		<table class="mt-5 w-full text-left max-md:block" aria-labelledby="skills">
			<thead class="max-md:sr-only">
				<tr class="border-border text-muted-foreground border-b text-sm">
					<th class="py-2 pr-6 font-medium">{m.home_skills_what()}</th>
					<th class="py-2 pr-6 font-medium">{m.home_skills_tools()}</th>
					<th class="py-2 font-medium">{m.home_skills_where()}</th>
				</tr>
			</thead>
			<tbody class="max-md:block">
				{#each skills as skill (skill.what)}
					<tr class="border-border border-b max-md:block max-md:py-4">
						<th scope="row" class="py-3 pr-6 font-semibold max-md:block max-md:py-0">
							{skill.what}
						</th>
						<td class="py-3 pr-6 max-md:block max-md:py-0">{skill.tools}</td>
						<td class="text-muted-foreground py-3 max-md:block max-md:py-0">{skill.where}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>

	<section class="my-24">
		<h2 class="text-2xl font-semibold tracking-tight">{m.home_contact_heading()}</h2>
		<p class="mt-3 text-lg">
			{m.home_contact_description()}
			<a
				class="text-primary font-medium underline underline-offset-4"
				href="mailto:contact@dkorver.nl"
			>
				contact@dkorver.nl
			</a>
		</p>
	</section>
</div>
