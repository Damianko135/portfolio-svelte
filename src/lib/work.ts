import BookOpenIcon from '@lucide/svelte/icons/book-open';
import BriefcaseIcon from '@lucide/svelte/icons/briefcase';
import GitBranchIcon from '@lucide/svelte/icons/git-branch';
import HammerIcon from '@lucide/svelte/icons/hammer';
import HouseIcon from '@lucide/svelte/icons/house';
import UsersIcon from '@lucide/svelte/icons/users';
import * as m from '#lib/paraglide/messages.js';
import { localizeHref } from '#lib/paraglide/runtime.js';

/** Functions, so each request gets the texts of its own language */
export const work = {
	platform: () => ({
		icon: GitBranchIcon,
		name: m.work_platform(),
		description: m.work_platform_desc(),
		tools: 'Kubernetes, Talos Linux, Argo CD, OpenTofu, Gitea',
		href: localizeHref('/blog/k3s-to-talos')
	}),
	lemnos: () => ({
		icon: HammerIcon,
		name: 'Lemnos',
		description: m.work_lemnos_desc(),
		tools: 'Rust',
		href: 'https://github.com/hephaistos-rs/lemnos'
	}),
	internship: () => ({
		icon: BriefcaseIcon,
		name: m.work_internship(),
		description: m.work_internship_desc(),
		tools: 'Kubernetes, Talos Linux, Argo CD, FortiGate, HPE, Cisco'
	}),
	tandem: () => ({
		icon: UsersIcon,
		name: 'Tandem IT',
		description: m.work_tandem_desc(),
		tools: 'SvelteKit, TypeScript, Docker',
		href: 'https://www.tandem-it.nl'
	}),
	kamur: () => ({
		icon: HouseIcon,
		name: 'Kamur',
		description: m.work_kamur_desc(),
		tools: 'GitHub Actions, Docker',
		href: 'https://kamur.nl'
	}),
	gopteran: () => ({
		icon: BookOpenIcon,
		name: 'Gopteran',
		description: m.work_gopteran_desc(),
		tools: 'Hugo, Markdown, CSS',
		href: 'https://gopteran.dev'
	})
};
