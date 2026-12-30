import { RESEND_API_KEY } from '$app/env/private';
import { fail } from '@sveltejs/kit';
import * as m from '#lib/paraglide/messages.js';
import type { Actions } from './$types';

const CONTACT_EMAIL = 'contact@dkorver.nl';
const RESEND_TIMEOUT_MS = 10_000;

function asSafeTrimmedString(value: { toString(): string } | null): string {
	return value?.toString().trim() ?? '';
}

function escapeHtml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

export const actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const name = asSafeTrimmedString(formData.get('name'));
		const email = asSafeTrimmedString(formData.get('email'));
		const message = asSafeTrimmedString(formData.get('message'));

		// Validation
		if (name.length === 0 || email.length === 0 || message.length === 0) {
			return fail(400, {
				field: name.length === 0 ? 'name' : email.length === 0 ? 'email' : 'message',
				error: m.contact_error_required(),
				name,
				email,
				message
			});
		}

		// Email validation
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			return fail(400, {
				error: m.contact_error_email(),
				field: 'email',
				name,
				email,
				message
			});
		}

		// Length validation
		if (name.length > 100) {
			return fail(400, {
				error: m.contact_error_name_long(),
				field: 'name',
				name,
				email,
				message
			});
		}

		if (message.length > 5000) {
			return fail(400, {
				error: m.contact_error_message_long(),
				field: 'message',
				name,
				email,
				message
			});
		}

		if (message.length < 10) {
			return fail(400, {
				error: m.contact_error_message_short(),
				field: 'message',
				name,
				email,
				message
			});
		}

		try {
			// Declared in src/env.ts: read from .env in development, from the Worker secret in production
			const resendApiKey = RESEND_API_KEY;

			if (!resendApiKey) {
				console.error('RESEND_API_KEY not configured');
				return fail(500, {
					error: m.contact_error_unavailable({ email: CONTACT_EMAIL }),
					name,
					email,
					message
				});
			}

			const controller = new AbortController();
			const timeoutId = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS);

			// Send email using Resend API
			const safeName = escapeHtml(name);
			const safeEmail = escapeHtml(email);
			const safeMessage = escapeHtml(message);

			const response = await fetch('https://api.resend.com/emails', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${resendApiKey}`
				},
				signal: controller.signal,
				body: JSON.stringify({
					from: 'Portfolio contactformulier <portfolio@dkorver.nl>', // dkorver.nl must be verified in Resend
					to: CONTACT_EMAIL,
					reply_to: email, // Visitor's email
					subject: `Portfolio Contact: ${name}`,
					html: `
						<h2>New Contact Form Submission</h2>
						<p><strong>From:</strong> ${safeName}</p>
						<p><strong>Email:</strong> ${safeEmail}</p>
						<p><strong>Message:</strong></p>
						<p>${safeMessage.replace(/\n/g, '<br>')}</p>
					`,
					text: `
New Contact Form Submission

From: ${name}
Email: ${email}

Message:
${message}
					`
				})
			});

			clearTimeout(timeoutId);

			if (!response.ok) {
				const errorData = await response.text();
				console.error('Resend API error:', errorData);

				if (response.status === 429) {
					return fail(429, {
						error: m.contact_error_rate_limit(),
						name,
						email,
						message
					});
				}

				if (response.status === 400) {
					return fail(400, {
						error: m.contact_error_rejected(),
						name,
						email,
						message
					});
				}

				return fail(500, {
					error: m.contact_error_send({ email: CONTACT_EMAIL }),
					name,
					email,
					message
				});
			}

			await response.json(); // Email sent successfully

			return {
				success: true
			};
		} catch (error) {
			if ((error as Error).name === 'AbortError') {
				return fail(504, {
					error: m.contact_error_timeout(),
					name,
					email,
					message
				});
			}

			console.error('Error sending email:', error);
			return fail(500, {
				error: m.contact_error_send({ email: CONTACT_EMAIL }),
				name,
				email,
				message
			});
		}
	}
} satisfies Actions;
