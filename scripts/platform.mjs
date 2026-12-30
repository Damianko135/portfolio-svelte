// The Git platform, before (K3s, github.com/Damianko135/gitea-k3s, tag k3s-final)
// and now (Talos). Each has two drawings: the machines and their network, and
// what runs in the cluster. Names and addresses are examples.
//
// On a desktop everything sits in grids, so that the place of every box is ours:
// D2 draws a line between grid boxes straight, so connected boxes have to be
// neighbours. A phone gets one column, with lines only between boxes that are
// under each other.

// The first line of a box is its name, the rest is detail (src/app.css)
const box = (id, ...l) => `${id}: "${l.join('\\n')}"`;
const clear = 'style: {fill: transparent; stroke: transparent}';
const space = (id, height) => `${id}: "" {\n  height: ${height}\n  style.opacity: 0\n}`;
/** A container with its boxes under each other; without a title it is invisible */
const column = (id, title, body, gap = 14) =>
	`${id}: "${title}" {\n  grid-columns: 1\n  vertical-gap: ${gap}\n  horizontal-gap: 14\n  ${title ? '' : clear}\n${body.filter(Boolean).join('\n')}\n}`;
const row = (id, title, body, gap = 50) =>
	`${id}: "${title}" {\n  grid-rows: 1\n  grid-gap: ${gap}\n  ${title ? '' : clear}\n${body.join('\n')}\n}`;
const move = '{style.animated: true}';

// `start` is K3s before the public network came in, in one VLAN
const infra = (l, direction) => {
	const wide = direction === 'right';
	const talos = l.kind === 'talos';
	const open = l.kind !== 'start';
	const nic = talos ? 'eth1' : 'public0';
	const bridge = column(
		'br',
		`${talos ? 'vmbr2' : 'vmbr0'}\\nVLAN-aware bridge`,
		[
			open ? box('pub', 'untagged', l.publicVlan) : '',
			box('int', 'VLAN 10', '192.168.10.0/24', 'gw .1')
		],
		wide ? 130 : 14
	);
	const worker = column('w', `${l.workers}\\n${l.wSize}`, [
		open ? box('pub', nic, '203.0.113.10', 'MetalLB') : '',
		l.kind === 'k3s' ? box('guard', 'nftables', 'via Ansible') : '',
		l.kind === 'k3s' ? box('reply', 'routing', 'via netplan') : '',
		box('int', 'eth0', 'VLAN 10'),
		box('os', ...l.wOs),
		box('disk', ...l.wDisk)
	]);
	const control = column('cp', `3× control plane\\n${l.cpSize}`, [
		l.kind === 'k3s' ? box('pub', 'public0') : '',
		box('int', 'eth0', 'VLAN 10', l.cpVip),
		box('os', ...l.cpOs),
		box('disk', ...l.cpDisk)
	]);
	const router = box('router', 'Internet, router', '203.0.113.1');
	const next = box('next', 'Traefik');
	const manage = box('manage', ...l.manage);
	// Where the public traffic leaves the node
	const out = l.kind === 'k3s' ? 'guard' : 'pub';

	if (!wide)
		return [
			'grid-columns: 1\ngrid-gap: 40',
			open ? router : '',
			bridge,
			worker,
			open ? next : '',
			control,
			manage,
			open ? `router <-> br: ${move}` : '',
			`br <-> w${open ? `: ${move}` : ''}`,
			open ? `w -> next: ${move}` : '',
			'manage -> cp'
		].join('\n');

	return [
		'grid-rows: 1\ngrid-gap: 70',
		open ? column('net', '', [router, space('s', 700)]) : '',
		row('pve', l.host, [bridge, column('vms', '', [worker, control], 24)], 90),
		column(
			'side',
			'',
			open ? [space('a', l.above), next, space('b', l.gap), manage] : [space('a', l.above), manage]
		),
		open ? `net.router <-> pve.br.pub: ${move}` : '',
		open ? `pve.br.pub <-> pve.vms.w.pub: ${move}` : '',
		'pve.br.int <-> pve.vms.w.int',
		'pve.br.int <-> pve.vms.cp',
		l.kind === 'k3s' ? `pve.vms.w.pub -> pve.vms.w.guard: ${move}` : '',
		open ? `pve.vms.w.${out} -> side.next: ${move}` : '',
		'side.manage -> pve.vms.cp'
	].join('\n');
};

const apps = (l, direction) => {
	const wide = direction === 'right';
	const group = (id) =>
		column(
			id,
			l.groups[id][0],
			l.groups[id].slice(1).map(([key, ...text]) => box(key, ...text)),
			id === 'edge' && wide ? 40 : 14
		);
	const main = ['edge', 'git', 'data'];
	const rest = ['gitops', ...(l.groups.watch ? ['watch'] : []), 'platform', 'extra'];
	const title = `${l.cluster}`;

	if (!wide)
		return [
			column('cluster', title, [...main, ...rest].map(group), 30),
			`cluster.edge -> cluster.git: ${move}`,
			`cluster.git -> cluster.data: ${move}`
		].join('\n');

	return [
		column(
			'cluster',
			title,
			[row('r1', '', main.map(group), 110), row('r2', '', rest.map(group), 30)],
			30
		),
		`cluster.r1.edge.traefik -> cluster.r1.edge.anubis: ${move}`,
		`cluster.r1.edge.anubis -> cluster.r1.git.gitea: ${move}`,
		`cluster.r1.git.gitea -> cluster.r1.data: ${move}`
	].join('\n');
};

const infraTexts = {
	start: {
		nl: {
			host: 'Proxmox-host pve',
			publicVlan: 'openbaar VLAN',
			workers: '5× worker (Ubuntu)',
			wSize: '4 vCPU, 16 GB',
			wOs: ['K3s', 'agent'],
			wDisk: ['disk', '150 GB'],
			cpSize: '2 vCPU, 8 GB',
			cpVip: 'kube-vip .50',
			cpOs: ['K3s', 'server, etcd'],
			cpDisk: ['disk', '50 GB'],
			manage: ['OpenTofu + Ansible'],
			above: 470
		},
		en: {
			host: 'Proxmox host pve',
			publicVlan: 'public VLAN',
			workers: '5× worker (Ubuntu)',
			wSize: '4 vCPU, 16 GB',
			wOs: ['K3s', 'agent'],
			wDisk: ['disk', '150 GB'],
			cpSize: '2 vCPU, 8 GB',
			cpVip: 'kube-vip .50',
			cpOs: ['K3s', 'server, etcd'],
			cpDisk: ['disk', '50 GB'],
			manage: ['OpenTofu + Ansible'],
			above: 470
		}
	},
	k3s: {
		nl: {
			host: 'Proxmox-host pve',
			publicVlan: 'openbaar VLAN',
			workers: '5× worker (Ubuntu)',
			wSize: '4 vCPU, 16 GB',
			wOs: ['K3s', 'agent'],
			wDisk: ['disk', '150 GB'],
			cpSize: '2 vCPU, 8 GB',
			cpVip: 'kube-vip .50',
			cpOs: ['K3s', 'server, etcd'],
			cpDisk: ['disk', '50 GB'],
			manage: ['OpenTofu + Ansible'],
			above: 150,
			gap: 640
		},
		en: {
			host: 'Proxmox host pve',
			publicVlan: 'public VLAN',
			workers: '5× worker (Ubuntu)',
			wSize: '4 vCPU, 16 GB',
			wOs: ['K3s', 'agent'],
			wDisk: ['disk', '150 GB'],
			cpSize: '2 vCPU, 8 GB',
			cpVip: 'kube-vip .50',
			cpOs: ['K3s', 'server, etcd'],
			cpDisk: ['disk', '50 GB'],
			manage: ['OpenTofu + Ansible'],
			above: 150,
			gap: 640
		}
	},
	talos: {
		nl: {
			host: 'Proxmox-host pve',
			publicVlan: 'openbaar VLAN',
			workers: '3× worker (Talos)',
			wSize: '8 vCPU, 20 GB',
			wOs: ['Kubernetes', 'kubelet'],
			wDisk: ['disks', '125, 190, 50 GB'],
			cpSize: '5 vCPU, 10 GB',
			cpVip: 'VIP 192.168.10.50',
			cpOs: ['Kubernetes', 'API-server, etcd'],
			cpDisk: ['disk', '64 GB'],
			manage: ['OpenTofu + talosctl'],
			above: 150,
			gap: 480
		},
		en: {
			host: 'Proxmox host pve',
			publicVlan: 'public VLAN',
			workers: '3× worker (Talos)',
			wSize: '8 vCPU, 20 GB',
			wOs: ['Kubernetes', 'kubelet'],
			wDisk: ['disks', '125, 190, 50 GB'],
			cpSize: '5 vCPU, 10 GB',
			cpVip: 'VIP 192.168.10.50',
			cpOs: ['Kubernetes', 'API server, etcd'],
			cpDisk: ['disk', '64 GB'],
			manage: ['OpenTofu + talosctl'],
			above: 150,
			gap: 480
		}
	}
};

const appTexts = (kind, lang) => {
	const t = (nl, en) => (lang === 'nl' ? nl : en);
	const talos = kind === 'talos';
	const groups = {
		edge: [
			t('Verkeer', 'Traffic'),
			['traefik', 'Traefik', t('2 replica’s', '2 replicas')],
			['anubis', 'Anubis', t('botfilter', 'bot filter')],
			['metallb', 'MetalLB', 'load balancer'],
			['certs', 'cert-manager', 'Let’s Encrypt']
		],
		git: [
			'Git',
			['gitea', 'Gitea', talos ? t('2 replica’s', '2 replicas') : '1 replica', 'SSH 2222'],
			['runners', 'Runners', t('5 voor jobs', '5 for jobs'), t('1 voor deploys', '1 for deploys')],
			['backup', t('Back-ups', 'Backups'), '3 CronJobs'],
			...(talos ? [['renovate', 'Renovate', 'updates']] : [])
		],
		data: [
			t('Data', 'Data'),
			...(talos
				? [['ceph', 'CephFS (Rook)', t('3 kopieën', '3 copies')]]
				: [['pvc', 'PVC', t('de repo’s', 'the repos')]]),
			['pg', 'PostgreSQL', talos ? '3 instances, CNPG' : '2 nodes, pgpool'],
			['vk', 'Valkey', talos ? 'Sentinel, HAProxy' : t('cluster, 6 pods', 'cluster, 6 pods')],
			['s3', 'Garage', t('S3, 3 replica’s', 'S3, 3 replicas')]
		],
		gitops: ['GitOps', ['argo', 'Argo CD', 'GitHub']],
		...(talos
			? {
					watch: [
						'Monitoring',
						['prom', 'Prometheus', 'Alertmanager'],
						['grafana', 'Grafana'],
						['loki', 'Loki', 'Alloy']
					],
					platform: [
						t('Platform', 'Platform'),
						['kyverno', 'Kyverno', 'policies'],
						['eso', 'External Secrets', 'secrets'],
						['cnpg', 'CloudNativePG', 'operator'],
						['small', 'local-path', 'metrics-server']
					],
					extra: [
						t('Apps van gildes', 'Guild apps'),
						['deploy', t('eigen apps', 'own apps')],
						['db', 'PostgreSQL', t('één per gilde', 'one per guild')],
						['avatars', 'ivatar', 'avatars']
					]
				}
			: {
					platform: [
						t('Onderhoud', 'Upkeep'),
						['kured', 'kured', t('herstart nodes', 'reboots nodes')],
						['suc', 'system-upgrade', t('K3s-patches', 'K3s patches')],
						['apt', 'unattended-upgrades', t('OS-updates', 'OS updates')]
					],
					extra: [
						t('Verder', 'Also'),
						['keda', 'KEDA', t('nog ongebruikt', 'not used yet')],
						['dns', 'CoreDNS', t('met eigen override', 'with an override')]
					]
				})
	};
	return {
		cluster: talos
			? t('Kubernetes op Talos', 'Kubernetes on Talos')
			: t('K3s-cluster\\n(op alle acht nodes)', 'K3s cluster\\n(on all eight nodes)'),
		groups
	};
};

// Read out by screen readers, in place of the drawings
const descriptions = {
	'k3s-start': {
		nl: 'De eerste opzet. Op één Proxmox-host hangen drie control planes en vijf workers met K3s aan één netwerk, VLAN 10. OpenTofu maakt de VM’s en Ansible richt ze in.',
		en: 'The first setup. On one Proxmox host, three control planes and five workers running K3s share one network, VLAN 10. OpenTofu creates the VMs and Ansible sets them up.'
	},
	'k3s-infra': {
		nl: 'K3s met het openbare netwerk erbij. Elke node kreeg een tweede netwerkkaart, public0. Verkeer komt via de router binnen op public0 en gaat langs nftables naar Traefik. Ansible zet de nftables-regels en de routing neer.',
		en: 'K3s with the public network added. Every node got a second network card, public0. Traffic arrives through the router on public0 and passes nftables to Traefik. Ansible sets up the nftables rules and the routing.'
	},
	'talos-infra': {
		nl: 'De Talos-versie. Drie control planes hebben alleen eth0 op VLAN 10. Drie workers hebben ook eth1: verkeer van de router komt daar binnen en gaat naar Traefik. OpenTofu maakt de VM’s en talosctl stuurt de configuratie.',
		en: 'The Talos version. Three control planes only have eth0 on VLAN 10. Three workers also have eth1: traffic from the router arrives there and goes to Traefik. OpenTofu creates the VMs and talosctl sends the configuration.'
	},
	'talos-apps': {
		nl: 'Wat er in Kubernetes op Talos draait, op de workers. Verkeer: Traefik, Anubis, MetalLB en cert-manager. Git: Gitea, runners, back-ups en Renovate. Data: CephFS, PostgreSQL, Valkey en Garage. Verder Argo CD, Prometheus, Grafana, Loki, Kyverno, External Secrets, CloudNativePG, local-path, metrics-server en de apps van gildes met hun eigen database.',
		en: 'What runs in Kubernetes on Talos, on the workers. Traffic: Traefik, Anubis, MetalLB and cert-manager. Git: Gitea, runners, backups and Renovate. Data: CephFS, PostgreSQL, Valkey and Garage. Also Argo CD, Prometheus, Grafana, Loki, Kyverno, External Secrets, CloudNativePG, local-path, metrics-server and guild apps with their own database.'
	}
};

const titles = {
	infra: { nl: 'De machines en het netwerk op', en: 'The machines and network on' },
	apps: { nl: 'De applicaties op', en: 'The applications on' }
};

export const platform = Object.fromEntries(
	[
		['k3s-start', 'start', 'infra'],
		['k3s-infra', 'k3s', 'infra'],
		['talos-infra', 'talos', 'infra'],
		['talos-apps', 'talos', 'apps']
	].map(([name, kind, part]) => {
		const on = kind === 'talos' ? 'Talos' : 'K3s';
		const content = (lang) => [
			`${titles[part][lang]} ${on}`,
			part === 'infra' ? { kind, ...infraTexts[kind][lang] } : appTexts(kind, lang)
		];
		return [
			name,
			{
				calm: true,
				zoom: 0.85,
				wide: true,
				layout: 'elk',
				description: descriptions[name],
				nl: content('nl'),
				en: content('en'),
				source: part === 'infra' ? infra : apps
			}
		];
	})
);
