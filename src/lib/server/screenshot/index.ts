import { waitUntil } from 'cloudflare:workers';
import { getCached } from './getCached';
import { generate } from './generate';
import { store } from './store';
import type { GetCachedOrGenerateOpts } from './types';

const DEFAULT_CACHE_SECONDS = 7 * 24 * 60 * 60; // 7 days
const EXPIRED_CACHE_SECONDS = 60; // Pick up the refreshed screenshot on the next visit

function imageResponse(image: ArrayBuffer, cacheSeconds: number): Response {
	return new Response(image, {
		headers: {
			'Content-Type': 'image/png',
			'Cache-Control': `public, max-age=${cacheSeconds}`
		}
	});
}

export async function getCachedOrGenerate(
	projectUrl: string,
	slug: string,
	opts: GetCachedOrGenerateOpts
): Promise<Response> {
	const cacheSeconds = opts.cacheSeconds ?? DEFAULT_CACHE_SECONDS;

	const refresh = async () => {
		const screenshot = await generate(projectUrl, opts.browser);
		// Storing in the background keeps a slow or failing R2 from blocking the response
		waitUntil(
			store(opts.bucket, slug, screenshot).catch((error) =>
				console.warn(`Failed to cache screenshot to R2 (non-fatal):`, error)
			)
		);
		return screenshot;
	};

	const cached = await getCached(opts.bucket, slug);
	if (!cached) return imageResponse(await refresh(), cacheSeconds);
	if (cached.ageSeconds < cacheSeconds) return imageResponse(cached.image, cacheSeconds);

	// Expired: a capture takes about 15 seconds, so show the old one and refresh in the background
	waitUntil(
		refresh().catch((error) => console.warn(`Keeping expired screenshot for ${projectUrl}:`, error))
	);
	return imageResponse(cached.image, EXPIRED_CACHE_SECONDS);
}

// Re-export for direct access if needed
export { getCached, generate, store };
export type { GetCachedOrGenerateOpts };
