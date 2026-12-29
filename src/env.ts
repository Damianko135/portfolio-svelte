import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	// Optional on purpose: without it the contact form shows a "temporarily unavailable" message
	RESEND_API_KEY: { schema: (input) => input }
});
