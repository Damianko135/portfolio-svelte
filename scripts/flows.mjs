// Builds the D2 drawings in src/lib/diagrams: `node scripts/flows.mjs`.
// Colours: src/app.css (.d2). `wide` drawings get a desktop and a mobile version.
import { rmSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { D2 } from '@d2lang/d2';
import { platform } from './platform.mjs';

const node = (id, label) => `${id}: "${label}"\n`;
const nodes = (labels) =>
	Object.entries(labels)
		.map(([id, l]) => node(id, l))
		.join('');

const drawings = {
	push: {
		wide: true,
		nl: [
			'Van git push naar live',
			[
				'git push',
				'pipeline bouwt\\nje image',
				'nieuwe tag\\nin de repo',
				'Argo CD\\nrolt uit',
				'live'
			]
		],
		en: [
			'From git push to live',
			[
				'git push',
				'pipeline builds\\nyour image',
				'new tag\\nin the repo',
				'Argo CD\\nrolls out',
				'live'
			]
		],
		source: (l) => nodes({ a: l[0], b: l[1], c: l[2], d: l[3], e: l[4] }) + 'a -> b -> c -> d -> e'
	},
	rules: {
		wide: true,
		// ELK would put the coder at the bottom of the narrow version
		layout: 'dagre',
		nl: [
			'De weg van een merge request',
			['coder', 'checks', 'review', 'merge', 'faalt', 'afgekeurd']
		],
		en: ['The way of a merge request', ['coder', 'checks', 'review', 'merge', 'fails', 'rejected']],
		source: (l) =>
			nodes({ a: l[0], b: l[1], c: l[2], d: l[3] }) +
			`a -> b -> c -> d\nb -> a: "${l[4]}"\nc -> a: "${l[5]}"`
	},
	delete: {
		wide: true,
		nl: [
			'Wat er gebeurt als een app uit de lijst verdwijnt',
			[
				'app weg\\nuit de lijst',
				'blijft\\ndraaien',
				'na 30 dagen\\nopgeruimd',
				'niks doen',
				'meer dan 30%\\ntegelijk'
			]
		],
		en: [
			'What happens when an app disappears from the list',
			[
				'app gone\\nfrom the list',
				'keeps\\nrunning',
				'cleaned up\\nafter 30 days',
				'do nothing',
				'more than 30%\\nat once'
			]
		],
		source: (l) => nodes({ a: l[0], b: l[1], c: l[2], d: l[3] }) + `a -> b -> c\nb -> d: "${l[4]}"`
	},
	ssh: {
		nl: ['Push: één machine logt in op alle servers', ['machine met\\nalle sleutels', 'server']],
		en: ['Push: one machine logs in to every server', ['machine with\\nall the keys', 'server']],
		source: (l) => nodes({ a: l[0], x: l[1], y: l[1], z: l[1] }) + `a -> x\na -> y\na -> z`
	},
	pull: {
		nl: ['Pull: elke server haalt zelf zijn config op', ['centrale\\nserver', 'server']],
		en: ['Pull: every server fetches its own config', ['central\\nserver', 'server']],
		// Drawn from the central server down, with the arrow heads pointing back up
		source: (l) => nodes({ a: l[0], x: l[1], y: l[1], z: l[1] }) + `a <- x\na <- y\na <- z`
	}
};

// The Git platform, before (K3s, github.com/Damianko135/gitea-k3s, tag k3s-final)
// and now (Talos). Both show the Proxmox host, its bridge, the VMs with their
// network cards and disks, and the cluster. Addresses are examples.
const lines = (...l) => `"${l.join('\\n')}"`;
const group = 'grid-columns: 1\n    grid-gap: 8';
const bare = 'style: {fill: transparent; stroke: transparent}';

Object.assign(drawings, platform);

const out = join(dirname(fileURLToPath(import.meta.url)), '../src/lib/diagrams');
for (const f of readdirSync(out))
	if (/^(push|rules|delete|ssh|pull|k3s|talos)(-start|-infra|-apps)?\./.test(f))
		rmSync(join(out, f));

const moving = '(** -> **)[*].style.animated: true\n(** <- **)[*].style.animated: true\n';
const d2 = new D2();
for (const [name, drawing] of Object.entries(drawings))
	for (const lang of ['nl', 'en']) {
		const [title, labels] = drawing[lang];
		const sizes = drawing.wide
			? [
					['desktop', drawing.direction ?? 'right'],
					['mobile', 'down']
				]
			: [['any', 'down']];
		for (const [size, direction] of sizes) {
			const svg = await d2.renderSVG(
				`direction: ${direction}\n${drawing.source(labels, direction)}\n${drawing.calm ? '' : moving}`,
				{
					pad: 4,
					noXMLTag: true,
					salt: `${name}-${lang}-${size}`,
					title,
					description: drawing.description?.[lang],
					// ELK keeps the arrows short, which matters when a drawing runs downwards
					layout: drawing.layout ?? (direction === 'down' ? 'elk' : 'dagre')
				}
			);
			// Its own size, so the text is as large in every drawing; CSS shrinks what does not fit
			const sized = svg.replace(
				/viewBox="0 0 (\d+) \d+"/,
				(box, width) => `width="${Math.round(width * (drawing.zoom ?? 1))}" ${box}`
			);
			writeFileSync(join(out, `${name}.${lang}.${size}.svg`), sized);
		}
	}
await d2.dispose();
