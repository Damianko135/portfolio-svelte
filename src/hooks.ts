import { deLocalizeUrl } from '#lib/paraglide/runtime.js';

export const reroute = (request: { url: string }) => deLocalizeUrl(request.url).pathname;
