<script lang="ts">
	import { tick } from 'svelte';
	import { enhance } from '$app/forms';
	import { Seo } from '#lib';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Textarea } from '#lib/components/ui/textarea/index.js';
	import { newTab } from '#lib/utils.js';
	import * as m from '#lib/paraglide/messages.js';
	import type { ActionData } from './$types';

	interface Props {
		form?: ActionData;
	}

	let { form }: Props = $props();

	let isSubmitting = $state(false);
	let networkError = $state(false);
	let errorBox = $state<HTMLDivElement | null>(null);
	let showSuccessMessage = $state(false);
	const contactFormStatusId = 'contact-form-status';
	const contactFormErrorId = 'contact-form-error';

	// Set once the visitor has corrected the field the server complained about
	let corrected = $state(false);

	let serverField = $derived(
		form && 'field' in form && typeof form.field === 'string' ? form.field : undefined
	);
	let invalidField = $derived(networkError || corrected ? undefined : serverField);
	// Errors about one field show up next to it, all others above the form
	let errorMessage = $derived(
		networkError ? m.contact_error_network() : serverField ? undefined : form?.error
	);

	function clearCorrected(event: Event) {
		const input = event.target as HTMLInputElement | HTMLTextAreaElement;
		if (input.name === invalidField && input.checkValidity()) corrected = true;
	}

	// Bring the error into view and announce it: the form is taller than most screens
	async function showError() {
		await tick();
		const target = invalidField ? document.getElementById(invalidField) : errorBox;
		target?.focus();
		target?.scrollIntoView({ block: 'center' });
	}

	let statusMessage = $derived.by(() => {
		if (isSubmitting) return m.contact_form_sending();
		if (showSuccessMessage) return m.contact_form_success();
		return '';
	});

	// Check if form was successfully submitted
	$effect(() => {
		if (form?.success) {
			isSubmitting = false;
			showSuccessMessage = true;
		}
	});

	function resetForm() {
		showSuccessMessage = false;
		form = undefined;
	}

	const contactLinks = [
		{ name: 'contact@dkorver.nl', href: 'mailto:contact@dkorver.nl' },
		{ name: 'LinkedIn', href: 'https://www.linkedin.com/in/dkorver/' },
		{ name: 'GitHub', href: 'https://github.com/Damianko135' }
	];
</script>

{#snippet fieldError(field: string)}
	{#if invalidField === field}
		<p id="{field}-error" class="text-destructive text-sm font-medium">{form?.error}</p>
	{/if}
{/snippet}

<Seo title={m.contact_title()} description={m.contact_meta_description()} />

<div class="mx-auto max-w-5xl px-5 pt-14 pb-24 md:pt-20">
	<h1 class="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{m.contact_heading()}</h1>
	<p class="text-muted-foreground mt-4 max-w-[58ch] text-lg">{m.contact_intro()}</p>

	<div class="mt-12 grid gap-16 md:grid-cols-[1fr_16rem]">
		<section>
			<h2 class="text-2xl font-semibold tracking-tight">{m.contact_form_send_message()}</h2>
			<p id={contactFormStatusId} class="sr-only" aria-live="polite" aria-atomic="true">
				{statusMessage}
			</p>
			{#if showSuccessMessage}
				<p class="mt-5 text-lg">{m.contact_form_success()}</p>
				<Button variant="outline" size="lg" class="mt-5 px-4" onclick={resetForm}>
					{m.contact_form_send_another()}
				</Button>
			{:else}
				<form
					method="POST"
					{@attach enhance(() => {
						isSubmitting = true;
						networkError = false;
						corrected = false;
						return async ({ result, update }) => {
							// Keep the page and the typed message when the request itself fails
							if (result.type === 'error') networkError = true;
							else await update();
							isSubmitting = false;
							if (errorMessage || invalidField) await showError();
						};
					})}
					oninput={clearCorrected}
					class="mt-5 flex flex-col gap-6"
				>
					{#if errorMessage}
						<div
							bind:this={errorBox}
							tabindex="-1"
							id={contactFormErrorId}
							role="alert"
							class="border-destructive text-destructive rounded-md border p-4 font-medium"
						>
							{errorMessage}
						</div>
					{/if}

					<div class="flex flex-col gap-2">
						<label for="name" class="font-medium">{m.contact_form_name()}</label>
						<Input
							id="name"
							name="name"
							type="text"
							class="h-11 md:text-base"
							value={form?.name ?? ''}
							autocomplete="name"
							minlength={2}
							maxlength={100}
							required
							disabled={isSubmitting}
							aria-invalid={invalidField === 'name' || undefined}
							aria-describedby={invalidField === 'name' ? 'name-error' : undefined}
						/>
						{@render fieldError('name')}
					</div>

					<div class="flex flex-col gap-2">
						<label for="email" class="font-medium">{m.contact_form_email()}</label>
						<Input
							id="email"
							name="email"
							type="email"
							class="h-11 md:text-base"
							value={form?.email ?? ''}
							autocomplete="email"
							inputmode="email"
							maxlength={254}
							spellcheck="false"
							required
							disabled={isSubmitting}
							aria-invalid={invalidField === 'email' || undefined}
							aria-describedby={invalidField === 'email' ? 'email-error' : undefined}
						/>
						{@render fieldError('email')}
					</div>

					<div class="flex flex-col gap-2">
						<label for="message" class="font-medium">{m.contact_form_message()}</label>
						<Textarea
							id="message"
							name="message"
							class="min-h-40 md:text-base"
							value={form?.message ?? ''}
							minlength={10}
							maxlength={5000}
							required
							disabled={isSubmitting}
							aria-invalid={invalidField === 'message' || undefined}
							aria-describedby={invalidField === 'message' ? 'message-error' : undefined}
						/>
						{@render fieldError('message')}
					</div>

					<Button type="submit" size="lg" class="self-start px-5" disabled={isSubmitting}>
						{isSubmitting ? m.contact_form_sending() : m.contact_form_submit()}
					</Button>
				</form>
			{/if}
		</section>

		<section>
			<h2 class="text-2xl font-semibold tracking-tight">{m.contact_direct_heading()}</h2>
			<ul class="mt-5 flex flex-col gap-3">
				{#each contactLinks as link (link.href)}
					<li>
						<a
							class="text-primary font-medium underline underline-offset-4"
							href={link.href}
							{...newTab(link.href)}
						>
							{link.name}
						</a>
					</li>
				{/each}
			</ul>
			<p class="text-muted-foreground mt-5">{m.contact_response_time_value()}</p>
		</section>
	</div>
</div>
