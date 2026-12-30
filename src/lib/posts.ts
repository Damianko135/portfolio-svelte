import * as m from '#lib/paraglide/messages.js';

/** Newest first. Message functions, so each request gets the texts of its own language */
export const posts = [
	{
		slug: 'k3s-to-talos',
		title: m.post_talos_title,
		summary: m.post_talos_summary,
		date: m.post_talos_date
	},
	{
		slug: 'certificates-a-day-too-late',
		title: m.post_certs_title,
		summary: m.post_certs_summary,
		date: m.post_certs_date
	},
	{
		slug: 'pull-configuration',
		title: m.post_pull_title,
		summary: m.post_pull_summary,
		date: m.post_pull_date
	},
	{
		slug: 'prompt-rules',
		title: m.post_rules_title,
		summary: m.post_rules_summary,
		date: m.post_rules_date
	},
	{
		slug: 'software-factory',
		title: m.post_factory_title,
		summary: m.post_factory_summary,
		date: m.post_factory_date
	},
	{
		slug: 'git-push-to-live',
		title: m.post_push_title,
		summary: m.post_push_summary,
		date: m.post_push_date
	},
	{
		slug: 'deleting-nothing-by-accident',
		title: m.post_delete_title,
		summary: m.post_delete_summary,
		date: m.post_delete_date
	}
] as const;

export type Slug = (typeof posts)[number]['slug'];
