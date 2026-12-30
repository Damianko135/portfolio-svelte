import { waitUntil } from 'cloudflare:workers';
import { getCached } from './getCached';
import { generate } from './generate';
import { store } from './store';
import type { GetCachedOrGenerateOpts } from './types';

const DEFAULT_CACHE_SECONDS = 7 * 24 * 60 * 60; // 7 days
const RETRY_AFTER_SECONDS = 15 * 60; // At most one capture per project in this period, even if it fails
const EXPIRED_CACHE_SECONDS = 60; // Pick up the refreshed screenshot on the next visit

function imageResponse(image: ArrayBuffer, cacheSeconds: number): Response {
	return new Response(image, {
		headers: {
			'Content-Type': 'image/png',
			'Cache-Control': `public, max-age=${cacheSeconds}`
		}
	});
}

/** Claims the right to capture; false when another request did so recently */
async function claimRefresh(bucket: R2Bucket, slug: string): Promise<boolean> {
	const key = `refreshing/${slug}`;
	const marker = await bucket.head(key);
	if (marker && Date.now() - marker.uploaded.getTime() < RETRY_AFTER_SECONDS * 1000) return false;
	// The condition lets only one of several simultaneous requests win
	const claimed = await bucket.put(key, '', {
		onlyIf: marker
			? {
					etagMatches: marker.etag,
					uploadedBefore: new Date(Date.now() - RETRY_AFTER_SECONDS * 1000)
				}
			: { etagDoesNotMatch: '*' }
	});
	return claimed !== null;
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
	if (cached && cached.ageSeconds < cacheSeconds) return imageResponse(cached.image, cacheSeconds);

	const mayRefresh = await claimRefresh(opts.bucket, slug);
	if (!cached) {
		if (!mayRefresh) throw new Error(`A capture of ${projectUrl} was already attempted recently`);
		return imageResponse(await refresh(), cacheSeconds);
	}

	// Expired: a capture takes about 15 seconds, so show the old one and refresh in the background
	if (mayRefresh) {
		waitUntil(
			refresh().catch((error) =>
				console.warn(`Keeping expired screenshot for ${projectUrl}:`, error)
			)
		);
	}
	return imageResponse(cached.image, EXPIRED_CACHE_SECONDS);
}

// Re-export for direct access if needed
export { getCached, generate, store };
export type { GetCachedOrGenerateOpts };
