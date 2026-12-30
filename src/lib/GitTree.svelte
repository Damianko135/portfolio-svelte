<script lang="ts" module>
	/** The order in the list is the order of the lines, from left to right */
	export interface Branch {
		name: string;
		color: string;
		/** Name of the branch this one was made from; main has none */
		from?: string;
	}
	export interface Commit {
		branch: string;
		/** Name of the branch that ends in this commit */
		merges?: string;
		period: string;
		title: string;
		text?: string;
		link?: { href: string; label: string };
		/** Still has to happen: drawn with dashed lines */
		planned?: boolean;
	}
</script>

<script lang="ts">
	import { newTab } from '#lib/utils.js';
	let { branches, commits }: { branches: Branch[]; commits: Commit[] } = $props();

	// Fixed distances at the top of a row; below that, lines stretch along with the text
	const NODE = 16;
	const BEND = 72;

	// Commits are listed newest first, so a branch starts at its last one
	const lines = $derived(
		branches.map((b, lane) => {
			const merge = commits.findIndex((c) => c.merges === b.name);
			return {
				...b,
				lane,
				parent: branches.findIndex((other) => other.name === b.from),
				start: commits.findLastIndex((c) => c.branch === b.name),
				merged: merge === -1 ? undefined : merge
			};
		})
	);
	type Line = (typeof lines)[number];
	const lineOf = (name: string) => lines.find((b) => b.name === name)!;
	const x = (lane: number, step: number) => step / 2 + lane * step;
	const curve = (low: number, high: number, step: number) => {
		const from = x(low, step);
		const to = x(high, step);
		return `M${from} ${BEND}C${from} ${NODE + 26} ${to} ${BEND - 26} ${to} ${NODE}`;
	};
</script>

{#snippet graph(row: number, step: number, commit: Commit, own: Line)}
	<g
		fill="none"
		stroke-width="2.5"
		stroke-linecap="round"
		stroke-dasharray={commit.planned ? '2 7' : undefined}
	>
		{#each lines as b (b.name)}
			{#if row === b.start}
				<line x1={x(b.lane, step)} x2={x(b.lane, step)} y1={NODE} y2="0" stroke={b.color} />
				{#if b.parent !== -1}
					<path d={curve(b.parent, b.lane, step)} stroke={b.color} />
				{/if}
			{:else if row === b.merged}
				<line x1={x(b.lane, step)} x2={x(b.lane, step)} y1="100%" y2={BEND} stroke={b.color} />
				<path d={curve(b.lane, b.parent, step)} stroke={b.color} />
			{:else if row < b.start && (b.merged === undefined || row > b.merged)}
				<line x1={x(b.lane, step)} x2={x(b.lane, step)} y1="100%" y2="0" stroke={b.color} />
			{/if}
		{/each}
	</g>
	<circle
		cx={x(own.lane, step)}
		cy={NODE}
		r="7"
		fill={commit.planned ? 'var(--background)' : own.color}
		stroke={commit.planned ? own.color : 'var(--background)'}
		stroke-width="3"
	/>
{/snippet}

<ol>
	{#each commits as commit, row (commit.title)}
		<li class="timeline-item flex gap-4 md:gap-8">
			<!-- Same drawing twice: narrow lanes on a phone, wide ones from md up -->
			<div
				class="relative w-(--w) shrink-0 md:hidden"
				style:--w="{lines.length * 11}px"
				aria-hidden="true"
			>
				<svg class="absolute inset-0 size-full overflow-visible">
					{@render graph(row, 11, commit, lineOf(commit.branch))}
				</svg>
			</div>
			<div
				class="relative w-(--w) shrink-0 max-md:hidden"
				style:--w="{lines.length * 46}px"
				aria-hidden="true"
			>
				<svg class="absolute inset-0 size-full overflow-visible">
					{@render graph(row, 46, commit, lineOf(commit.branch))}
				</svg>
			</div>
			<div class="min-h-24 min-w-0 pb-8">
				<p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-8">
					<span
						class="bg-muted rounded-md border-l-4 px-2 font-mono leading-6"
						style:border-color={lineOf(commit.branch).color}
					>
						{commit.branch}
					</span>
					<span class="text-muted-foreground">{commit.period}</span>
				</p>
				<h3 class="mt-1 text-xl font-semibold tracking-tight">{commit.title}</h3>
				{#if commit.text}<p class="mt-1 max-w-[55ch]">{commit.text}</p>{/if}
				{#if commit.link}
					<p class="mt-2">
						<a
							class="text-primary font-medium underline underline-offset-4"
							href={commit.link.href}
							{...newTab(commit.link.href)}
						>
							{commit.link.label}
						</a>
					</p>
				{/if}
			</div>
		</li>
	{/each}
</ol>
