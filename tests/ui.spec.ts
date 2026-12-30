import { test, expect } from '@playwright/test';

const BASE = process.env['BASE_URL'] || 'http://localhost:5173';

test('English pages render in English and links stay in English', async ({ page }) => {
	await page.goto(`${BASE}/en/about`);
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
	await page.locator('header nav a', { hasText: 'Projects' }).first().click();
	await expect(page).toHaveURL(/\/en\/projects$/);
});

test('theme toggle switches and survives a reload', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
	const html = page.locator('html');
	await expect(html).toHaveAttribute('data-mode', 'light');
	const toggle = page.locator('header [data-part="control"]:visible');
	expect((await toggle.boundingBox())?.width).toBeGreaterThan(30);
	await toggle.click();
	await expect(html).toHaveAttribute('data-mode', 'dark');
	await page.reload();
	await expect(html).toHaveAttribute('data-mode', 'dark');
});

test('failed submit keeps the message and focuses the error', async ({ page }) => {
	await page.route('**/contact*', (route) =>
		route.request().method() === 'POST' ? route.abort() : route.continue()
	);
	await page.goto(`${BASE}/contact`, { waitUntil: 'networkidle' });
	await page.fill('#name', 'Playwright Tester');
	await page.fill('#email', 'test@example.com');
	await page.fill('#message', 'Hello from Playwright tests.');
	await page.click('form button[type="submit"]');
	await expect(page.locator('#contact-form-error')).toBeFocused();
	await expect(page.locator('#message')).toHaveValue('Hello from Playwright tests.');
});
