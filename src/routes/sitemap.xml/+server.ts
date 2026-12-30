import type { RequestHandler } from '@sveltejs/kit';
import * as sitemap from 'super-sitemap/sveltekit';

export const GET: RequestHandler = async ({ url }) => {
	return await sitemap.response({
		origin: url.origin
		// Optionally, you can add excludeRoutePatterns, paramValues, etc. here
	});
};
