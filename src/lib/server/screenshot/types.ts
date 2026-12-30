export interface GetCachedOrGenerateOpts {
	bucket: R2Bucket;
	browser: BrowserRun;
	cacheSeconds?: number;
}
