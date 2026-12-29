import { captureScreenshot } from '../browser/captureScreenshot';

export async function generate(
	projectUrl: string,
	browserBinding: BrowserRun
): Promise<ArrayBuffer> {
	return captureScreenshot(projectUrl, browserBinding);
}
