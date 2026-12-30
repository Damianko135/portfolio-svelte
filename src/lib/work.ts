import * as m from '#lib/paraglide/messages.js';
import { localizeHref } from '#lib/paraglide/runtime.js';

/** Functions, so each request gets the texts of its own language */
export const work = {
	platform: () => ({
		name: m.work_platform(),
		description: m.work_platform_desc(),
		tools: 'Kubernetes, Talos Linux, Argo CD, OpenTofu, Gitea',
		href: localizeHref('/reports/git-platform')
	}),
	lemnos: () => ({
		name: 'Lemnos',
		description: m.work_lemnos_desc(),
		tools: 'Rust',
		href: 'https://github.com/hephaistos-rs/lemnos'
	}),
	internship: () => ({
		name: m.work_internship(),
		description: m.work_internship_desc(),
		tools: 'Kubernetes, Talos Linux, Argo CD, FortiGate, HPE, Cisco'
	}),
	tandem: () => ({
		name: 'Tandem IT',
		description: m.work_tandem_desc(),
		tools: 'SvelteKit, TypeScript, Docker',
		href: 'https://www.tandem-it.nl'
	}),
	kamur: () => ({
		name: 'Kamur',
		description: m.work_kamur_desc(),
		tools: 'GitHub Actions, Docker',
		href: 'https://kamur.nl'
	}),
	gopteran: () => ({
		name: 'Gopteran',
		description: m.work_gopteran_desc(),
		tools: 'Hugo, Markdown, CSS',
		href: 'https://gopteran.dev'
	})
};
