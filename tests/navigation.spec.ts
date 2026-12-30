import { test, expect } from '@playwright/test';

const BASE = process.env['BASE_URL'] || 'http://localhost:5173';

test('projects page lists the projects and links to the blog post', async ({ page }) => {
	await page.goto(`${BASE}/projects`);
	await expect(page.locator('main li h3')).toHaveCount(8);
	await page.locator('main').getByRole('link', { name: 'Git-platform' }).click();
	await expect(page).toHaveURL(/\/blog\/k3s-to-talos$/);
});

test('contact page offers a direct mail link', async ({ page }) => {
	await page.goto(`${BASE}/contact`);
	await expect(page.locator('main a[href="mailto:contact@dkorver.nl"]')).toBeVisible();
});
