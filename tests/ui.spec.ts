import { test, expect } from '@playwright/test';

const BASE = process.env['BASE_URL'] || 'http://localhost:5173';

test('English pages render in English and links stay in English', async ({ page }) => {
	await page.goto(`${BASE}/en/about`);
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
	await page.locator('header nav a', { hasText: 'Work' }).first().click();
	await expect(page).toHaveURL(/\/en\/projects$/);
});

test('theme toggle switches and survives a reload', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
	const html = page.locator('html');
	await expect(html).toHaveAttribute('data-mode', 'light');
	const toggle = page.getByRole('button', { name: 'Donkere modus wisselen' });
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

for (const [path, lang, other] of [
	['/reports/git-platform', 'nl', 'English'],
	['/en/reports/git-platform', 'en', 'Nederlands']
] as const) {
	test(`report in ${lang} has the drawing and switches language in place`, async ({ page }) => {
		await page.goto(`${BASE}${path}`);
		await expect(page.locator('html')).toHaveAttribute('lang', lang);
		await expect(page.locator('figure svg:visible')).toHaveCount(1);
		await page.getByRole('link', { name: other, exact: true }).click();
		await expect(page.locator('html')).toHaveAttribute('lang', lang === 'nl' ? 'en' : 'nl');
		await expect(page).toHaveURL(/\/reports\/git-platform$/);
	});
}

for (const path of [
	'/',
	'/en',
	'/reports',
	'/reports/git-platform',
	'/projects',
	'/about',
	'/contact'
]) {
	test(`${path} does not scroll sideways on a phone`, async ({ page }) => {
		await page.setViewportSize({ width: 360, height: 740 });
		await page.goto(`${BASE}${path}`);
		const [content, screen] = await page.evaluate(() => [
			document.documentElement.scrollWidth,
			document.documentElement.clientWidth
		]);
		expect(content).toBeLessThanOrEqual(screen ?? 0);
	});
}

for (const path of ['//example.com/x', '/en//example.com/x']) {
	test(`language links stay on this site for ${path}`, async ({ page }) => {
		await page.goto(`${BASE}${path}`);
		const hosts = await page
			.locator('header a[hreflang]')
			.evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).host));
		expect(hosts).toEqual([new URL(BASE).host, new URL(BASE).host]);
	});
}
