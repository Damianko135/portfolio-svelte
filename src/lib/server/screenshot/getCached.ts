import { getScreenshotObject } from '../r2/cache';

export async function getCached(
	bucket: R2Bucket,
	slug: string
): Promise<{ image: ArrayBuffer; ageSeconds: number } | null> {
	const key = `screenshots/${slug}.png`;
	const object = await getScreenshotObject(bucket, key);
	if (!object) return null;
	return {
		image: await object.arrayBuffer(),
		ageSeconds: (Date.now() - object.uploaded.getTime()) / 1000
	};
}
