<script lang="ts">
	import { forceCollide, forceLink, forceManyBody, forceSimulation } from 'd3-force';
	import type { SimulationNodeDatum } from 'd3-force';

	let { label }: { label: string } = $props();

	const W = 360;
	const H = 300;
	interface Role extends SimulationNodeDatum {
		id: string;
		x: number;
		y: number;
	}

	const roles = ['coder', 'reviewer', 'tester', 'steward', 'maintainer', 'supervisor'];
	const hub: Role = { id: 'script', x: W / 2, y: H / 2, fx: W / 2, fy: H / 2 };
	// Start on a circle, so the server and the browser draw the same picture
	const all: Role[] = [
		hub,
		...roles.map((id, i) => {
			const a = (i / roles.length) * 2 * Math.PI;
			return { id, x: W / 2 + 115 * Math.cos(a), y: H / 2 + 105 * Math.sin(a) };
		})
	];

	const clamp = (v: number, max: number) => Math.max(46, Math.min(max - 46, v));
	const snapshot = () => all.map(({ id, x, y }) => ({ id, x, y }));

	const simulation = forceSimulation(all)
		.stop()
		.force('link', forceLink(all.slice(1).map((n) => ({ source: n, target: hub }))).distance(115))
		.force('charge', forceManyBody().strength(-260))
		.force('collide', forceCollide(44));
	simulation.tick(200);

	let nodes = $state.raw(snapshot());
	simulation.on('tick', () => {
		for (const n of all) {
			n.x = clamp(n.x, W);
			n.y = clamp(n.y, H);
		}
		nodes = snapshot();
	});
	$effect(() => () => simulation.stop());

	let dragged: Role | undefined;

	/** touch-action is ignored inside an SVG, so stop the page from scrolling ourselves */
	function holdPage(node: SVGGElement) {
		const stop = (event: TouchEvent) => event.preventDefault();
		node.addEventListener('touchstart', stop, { passive: false });
		return () => node.removeEventListener('touchstart', stop);
	}

	// With reduced motion only the dragged box moves (WCAG 2.3.3)
	const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

	function move(event: PointerEvent) {
		if (!dragged) return;
		const svg = (event.currentTarget as SVGElement).closest('svg')!;
		const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(
			svg.getScreenCTM()!.inverse()
		);
		dragged.fx = clamp(p.x, W);
		dragged.fy = clamp(p.y, H);
		if (still()) {
			dragged.x = dragged.fx;
			dragged.y = dragged.fy;
			nodes = snapshot();
		}
	}
	function grab(event: PointerEvent, id: string) {
		dragged = all.find((n) => n.id === id);
		(event.currentTarget as SVGElement).setPointerCapture(event.pointerId);
		move(event);
		if (!still()) simulation.alphaTarget(0.3).restart();
	}
	function drop() {
		if (!dragged) return;
		// The script stays where you leave it, the roles find their own place again
		if (dragged !== hub) dragged.fx = dragged.fy = null;
		dragged = undefined;
		simulation.alphaTarget(0);
	}
</script>

<svg
	viewBox="0 0 {W} {H}"
	class="mx-auto w-full max-w-lg select-none"
	role="img"
	aria-label={label}
>
	{#each nodes.slice(1) as n (n.id)}
		<line
			x1={nodes[0]!.x}
			y1={nodes[0]!.y}
			x2={n.x}
			y2={n.y}
			stroke="var(--primary)"
			stroke-width="1.5"
		/>
	{/each}
	{#each nodes as n, i (n.id)}
		<g
			{@attach holdPage}
			role="presentation"
			class="cursor-grab touch-none active:cursor-grabbing"
			transform="translate({n.x} {n.y})"
			onpointerdown={(e) => grab(e, n.id)}
			onpointermove={move}
			onpointerup={drop}
			onpointercancel={drop}
		>
			<rect
				x="-44"
				y="-17"
				width="88"
				height="34"
				rx="6"
				fill={i === 0 ? 'var(--primary)' : 'var(--muted)'}
				stroke="var(--primary)"
			/>
			<text
				y="5"
				text-anchor="middle"
				font-size="14"
				fill={i === 0 ? 'var(--background)' : 'var(--foreground)'}
			>
				{n.id}
			</text>
		</g>
	{/each}
</svg>
