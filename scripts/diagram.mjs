// Builds the network drawing in src/lib/diagrams: `node scripts/diagram.mjs`.
// Labels: T below. Geometry: desktop() and mobile(). Colours: src/app.css (.nd-*).
// Facts come from https://github.com/Damianko135/gitea-k3s (tag k3s-final).
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const T = {
	nl: {
		title: 'Netwerktekening van het Git-platform op K3s',
		desc: 'Een verzoek komt van internet via de router 203.0.113.1 binnen op public0, de tweede netwerkkaart van elke node, die zelf geen IP-adres heeft. MetalLB beantwoordt daar ARP voor 203.0.113.10. Een nftables-guard laat alleen tcp 80, 443 en 2222 en beperkt ICMP naar dat adres door. Traefik stuurt HTTPS via Anubis naar Gitea; vertrouwde netwerken slaan Anubis over en SSH op 2222 gaat rechtstreeks naar Gitea. Argo CD is alleen bereikbaar vanaf privé-adressen. Gitea gebruikt PostgreSQL, Valkey en Garage. Antwoorden gaan via public0 terug naar de router. Alles draait op één Proxmox-host: drie control planes met het kube-vip-adres 192.168.10.50 en vijf workers, verbonden met het interne netwerk VLAN 10, 192.168.10.0/24.',
		internet: 'Internet',
		router: 'Router',
		pub: 'Openbaar netwerk, untagged',
		ret: 'antwoorden terug via public0 (policy routing)',
		retM: 'antwoorden terug via public0',
		host: 'Proxmox-host pve',
		nic2: '2e NIC op elke node, zonder IP-adres',
		lb: 'MetalLB beantwoordt ARP',
		guard: 'nftables-guard',
		guardS: 'alleen tcp 80, 443, 2222, beperkt ICMP',
		cluster: 'K3s-cluster',
		rep2: '2 replica’s',
		redir: '80 stuurt door naar 443',
		trusted: 'vertrouwde netwerken, zonder Anubis',
		trustedM: ['vertrouwd', 'netwerk'],
		ssh: 'SSH 2222, rechtstreeks',
		priv: 'alleen vanaf privé-adressen',
		privM: ['alleen vanaf', 'privé-adres'],
		bot: 'botfilter',
		rep1: '1 replica',
		repos: 'repo’s op PVC',
		pg: ['2 nodes,', 'via pgpool'],
		vk: ['cluster,', '6 pods'],
		s3: ['S3-opslag,', '3 replica’s'],
		cps: '3 control planes, kube-vip',
		wks: '5 workers',
		pods: 'pods kunnen op alle acht nodes draaien',
		int: 'Intern netwerk, VLAN 10',
		gw: 'gateway',
		nic1: '1e NIC van elke node'
	},
	en: {
		title: 'Network drawing of the Git platform on K3s',
		desc: 'A request arrives from the internet through the router 203.0.113.1 on public0, the second network card of every node, which has no IP address of its own. MetalLB answers ARP for 203.0.113.10 there. An nftables guard admits only tcp 80, 443 and 2222 and limited ICMP to that address. Traefik sends HTTPS through Anubis to Gitea; trusted networks skip Anubis, and SSH on 2222 goes straight to Gitea. Argo CD is reachable from private addresses only. Gitea uses PostgreSQL, Valkey and Garage. Replies return to the router through public0. Everything runs on one Proxmox host: three control planes with the kube-vip address 192.168.10.50 and five workers, connected to the internal network VLAN 10, 192.168.10.0/24.',
		internet: 'Internet',
		router: 'Router',
		pub: 'Public network, untagged',
		ret: 'replies return through public0 (policy routing)',
		retM: 'replies return through public0',
		host: 'Proxmox host pve',
		nic2: '2nd NIC on every node, no IP address',
		lb: 'MetalLB answers ARP',
		guard: 'nftables guard',
		guardS: 'only tcp 80, 443, 2222, limited ICMP',
		cluster: 'K3s cluster',
		rep2: '2 replicas',
		redir: '80 redirects to 443',
		trusted: 'trusted networks, without Anubis',
		trustedM: ['trusted', 'network'],
		ssh: 'SSH 2222, direct',
		priv: 'private addresses only',
		privM: ['private', 'addresses only'],
		bot: 'bot filter',
		rep1: '1 replica',
		repos: 'repos on PVC',
		pg: ['2 nodes,', 'via pgpool'],
		vk: ['cluster,', '6 pods'],
		s3: ['S3 storage,', '3 replicas'],
		cps: '3 control planes, kube-vip',
		wks: '5 workers',
		pods: 'pods can run on all eight nodes',
		int: 'Internal network, VLAN 10',
		gw: 'gateway',
		nic1: '1st NIC of every node'
	}
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// classes: h name, s small, m mono small, b mono strong; +e end, +c centred
const t = (x, y, s, c = 's') =>
	`<text x="${x}" y="${y}" class="${c
		.split(' ')
		.map((k) => 'nd-' + k)
		.join(' ')}">${esc(s)}</text>`;
const box = (x, y, w, h, c = 'box') =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="nd-${c}"/>`;
const line = (d, c = 'line') => `<path d="${d}" class="nd-${c}"/>`;
// Arrow with its own head: no <marker> ids to collide when several SVGs share a page.
const arrow = (x1, y1, x2, y2, c = 'line') => {
	const v = x1 === x2,
		s = Math.sign(v ? y2 - y1 : x2 - x1),
		k = 8 * s;
	const end = v ? `V${y2 - k}` : `H${x2 - k}`;
	const head = v ? `M${x2} ${y2}l-4 ${-k}h8z` : `M${x2} ${y2}l${-k} -4v8z`;
	return (
		line(`M${x1} ${y1}${end}`, c) +
		`<path d="${head}" class="nd-${c === 'acc' ? 'headacc' : 'head'}"/>`
	);
};
const row = (...a) => a.join('\n');

function desktop(L) {
	const o = [];
	// networks and frames
	o.push(line('M8 160H952', 'rail'), t(952, 150, L.pub, 's e'));
	o.push(box(8, 204, 944, 536, 'frame'), t(940, 226, L.host, 's e'));
	o.push(
		box(20, 236, 920, 56, 'frame'),
		box(20, 308, 920, 412, 'frame'),
		t(928, 331, L.cluster, 's e')
	);
	// request in, reply out
	o.push(
		arrow(88, 44, 88, 76, 'acc'),
		arrow(88, 124, 88, 352, 'acc'),
		arrow(152, 352, 152, 124, 'ret'),
		t(166, 186, L.ret)
	);
	o.push(box(40, 8, 160, 36), t(120, 31, L.internet, 'h c'));
	o.push(box(40, 76, 160, 48), t(120, 96, L.router, 'h c'), t(120, 114, '203.0.113.1', 'm c'));
	// public0
	o.push(t(180, 260, 'public0', 'b'), t(180, 279, L.nic2));
	o.push(t(462, 260, '203.0.113.10', 'b'), t(462, 279, L.lb));
	o.push(t(684, 260, L.guard, 'h'), t(684, 279, L.guardS));
	// pods
	o.push(
		box(40, 352, 160, 232),
		t(120, 452, 'Traefik', 'h c'),
		t(120, 471, L.rep2, 's c'),
		t(120, 489, L.redir, 's c')
	);
	o.push(arrow(200, 384, 590, 384), t(212, 376, L.trusted));
	o.push(arrow(200, 440, 400, 440, 'acc'), t(212, 432, 'HTTPS 443'));
	o.push(box(400, 416, 120, 48), t(460, 436, 'Anubis', 'h c'), t(460, 454, L.bot, 's c'));
	o.push(arrow(520, 440, 590, 440, 'acc'), t(551, 432, '3000', 'm c'));
	o.push(arrow(200, 500, 590, 500), t(212, 492, L.ssh));
	o.push(arrow(200, 560, 400, 560), t(212, 552, L.priv));
	o.push(box(400, 536, 120, 48), t(460, 565, 'Argo CD', 'h c'));
	o.push(
		box(590, 352, 120, 180),
		t(650, 434, 'Gitea', 'h c'),
		t(650, 453, L.rep1, 's c'),
		t(650, 471, L.repos, 's c')
	);
	[
		['PostgreSQL', L.pg, '5432'],
		['Valkey', L.vk, '6379'],
		['Garage', L.s3, '3900']
	].forEach(([n, s, p], i) => {
		const y = 352 + i * 66;
		o.push(arrow(710, y + 24, 792, y + 24), t(748, y + 16, p, 'm c'));
		o.push(box(792, y, 136, 48), t(860, y + 20, n, 'h c'), t(860, y + 38, s.join(' '), 's c'));
	});
	// nodes
	o.push(
		t(40, 626, L.cps),
		t(356, 626, '192.168.10.50:6443', 'm e'),
		t(388, 626, L.wks),
		t(928, 626, L.pods, 's e')
	);
	for (let i = 0; i < 8; i++) {
		const cp = i < 3,
			x = cp ? 40 + i * 108 : 388 + (i - 3) * 110;
		o.push(
			box(x, 640, 100, 48),
			t(x + 50, 660, cp ? `cp-${i + 1}` : `worker-${i - 2}`, 's c'),
			t(x + 50, 678, cp ? `.${100 + i}` : `.${147 + i}`, 'm c')
		);
		o.push(line(`M${x + 50} 688V772`, 'line'));
	}
	o.push(
		line('M8 772H952', 'rail'),
		t(8, 794, L.int),
		t(196, 794, '192.168.10.0/24', 'm'),
		t(330, 794, L.gw),
		t(388, 794, '192.168.10.1', 'm'),
		t(952, 794, L.nic1, 's e')
	);
	return { w: 960, h: 804, body: row(...o) };
}

function mobile(L) {
	const o = [];
	o.push(line('M4 136H356', 'rail'), t(356, 127, L.pub, 's e'));
	o.push(box(4, 176, 352, 764, 'frame'), t(344, 196, L.host, 's e'));
	o.push(
		box(12, 206, 336, 134, 'frame'),
		box(12, 352, 336, 576, 'frame'),
		t(336, 373, L.cluster, 's e')
	);
	o.push(
		arrow(36, 36, 36, 58, 'acc'),
		arrow(36, 102, 36, 384, 'acc'),
		arrow(60, 384, 60, 102, 'ret'),
		t(72, 160, L.retM)
	);
	o.push(box(20, 6, 120, 30), t(80, 26, L.internet, 'h c'));
	o.push(box(20, 58, 120, 44), t(80, 77, L.router, 'h c'), t(80, 94, '203.0.113.1', 'm c'));
	o.push(t(76, 228, 'public0', 'b'), t(76, 245, L.nic2));
	o.push(t(76, 270, '203.0.113.10', 'b'), t(76, 287, L.lb));
	o.push(t(76, 312, L.guard, 'h'), t(76, 329, L.guardS));
	o.push(
		box(24, 384, 312, 48),
		t(180, 404, 'Traefik', 'h c'),
		t(180, 422, `${L.rep2}, ${L.redir}`, 's c')
	);
	o.push(arrow(36, 432, 36, 486, 'acc'), t(44, 454, 'HTTPS'), t(44, 470, '443', 'm'));
	o.push(box(24, 486, 88, 46), t(68, 505, 'Anubis', 'h c'), t(68, 523, L.bot, 's c'));
	o.push(arrow(36, 532, 36, 576, 'acc'), t(44, 556, '3000', 'm'));
	o.push(arrow(130, 432, 130, 576), t(137, 454, L.trustedM[0]), t(137, 470, L.trustedM[1]));
	o.push(arrow(202, 432, 202, 576), t(209, 454, 'SSH'), t(209, 470, '2222', 'm'));
	o.push(
		arrow(290, 432, 290, 474),
		box(244, 474, 92, 62),
		t(290, 493, 'Argo CD', 'h c'),
		t(290, 511, L.privM[0], 's c'),
		t(290, 527, L.privM[1], 's c')
	);
	o.push(
		box(24, 576, 312, 48),
		t(180, 596, 'Gitea', 'h c'),
		t(180, 614, `${L.rep1}, ${L.repos}`, 's c')
	);
	[
		['PostgreSQL', L.pg, '5432'],
		['Valkey', L.vk, '6379'],
		['Garage', L.s3, '3900']
	].forEach(([n, s, p], i) => {
		const x = 24 + i * 107;
		o.push(arrow(x + 49, 624, x + 49, 662), t(x + 56, 646, p, 'm'));
		o.push(
			box(x, 662, 98, 62),
			t(x + 49, 681, n, 'h c'),
			t(x + 49, 699, s[0], 's c'),
			t(x + 49, 715, s[1], 's c')
		);
	});
	o.push(t(24, 754, L.cps), t(24, 771, '192.168.10.50:6443', 'm'));
	for (let i = 0; i < 3; i++)
		o.push(
			box(24 + i * 107, 780, 98, 42),
			t(73 + i * 107, 797, `cp-${i + 1}`, 's c'),
			t(73 + i * 107, 814, `.${100 + i}`, 'm c')
		);
	o.push(t(24, 845, L.wks), t(336, 845, L.pods, 's e'));
	for (let i = 0; i < 5; i++)
		o.push(
			box(24 + i * 64, 854, 56, 42),
			t(52 + i * 64, 871, `w-${i + 1}`, 's c'),
			t(52 + i * 64, 888, `.${150 + i}`, 'm c')
		);
	o.push(line('M24 908H336'), line('M180 908V966'), t(188, 958, L.nic1));
	o.push(
		line('M4 966H356', 'rail'),
		t(4, 986, L.int),
		t(4, 1003, '192.168.10.0/24', 'm'),
		t(356, 1003, `${L.gw} .1`, 's e')
	);
	return { w: 360, h: 1012, body: row(...o) };
}

const SANS =
	'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace';

const out = join(dirname(fileURLToPath(import.meta.url)), '../src/lib/diagrams');
mkdirSync(out, { recursive: true });
for (const lang of ['nl', 'en'])
	for (const [size, draw] of [
		['desktop', desktop],
		['mobile', mobile]
	]) {
		const { w, h, body } = draw(T[lang]);
		const id = `nd-${lang}-${size}`;
		// pathLength and --i drive the one animation in app.css
		let i = 0;
		const paths = body.replace(/<path ([^>]*class="nd-acc")/g, (_, rest) => {
			return `<path pathLength="1" style="--i:${i++}" ${rest}`;
		});
		writeFileSync(
			join(out, `network.${lang}.${size}.svg`),
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${size === 'desktop' ? `7.5 0 ${w - 15} ${h}` : `0 0 ${w} ${h}`}" class="nd-svg ${id}" width="100%" lang="${lang}" role="img" aria-labelledby="${id}-t ${id}-d">
<title id="${id}-t">${T[lang].title}</title>
<desc id="${id}-d">${T[lang].desc}</desc>
${paths}
</svg>
`
		);
	}
