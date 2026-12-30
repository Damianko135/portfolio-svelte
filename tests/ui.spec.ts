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
	['/blog/k3s-to-talos', 'nl', 'English'],
	['/en/blog/k3s-to-talos', 'en', 'Nederlands']
] as const) {
	test(`blog post in ${lang} has the drawing and switches language in place`, async ({ page }) => {
		await page.goto(`${BASE}${path}`);
		await expect(page.locator('html')).toHaveAttribute('lang', lang);
		await expect(page.locator('figure .d2 > svg:visible')).toHaveCount(4);
		await page.getByRole('link', { name: other, exact: true }).click();
		await expect(page.locator('html')).toHaveAttribute('lang', lang === 'nl' ? 'en' : 'nl');
		await expect(page).toHaveURL(/\/blog\/k3s-to-talos$/);
	});
}

test('the moving lines in the drawings can be paused', async ({ page }) => {
	// The button only works once the page has hydrated
	await page.goto(`${BASE}/blog/k3s-to-talos`, { waitUntil: 'networkidle' });
	const line = page.locator('.d2 .animated-connection:visible').first();
	await expect(line).toHaveCSS('animation-play-state', 'running');
	await page.getByRole('button', { name: 'Pauzeer animatie' }).first().click();
	await expect(line).toHaveCSS('animation-play-state', 'paused');
});

const postPaths = [
	'/blog/certificates-a-day-too-late',
	'/blog/pull-configuration',
	'/blog/prompt-rules',
	'/blog/software-factory',
	'/blog/git-push-to-live',
	'/blog/deleting-nothing-by-accident'
];

for (const path of [
	'/',
	'/en',
	'/blog',
	'/blog/k3s-to-talos',
	...postPaths,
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

for (const path of ['/', '/projects', '/about', '/contact', '/blog/k3s-to-talos']) {
	test(`${path} opens only links to other sites in a new tab`, async ({ page }) => {
		await page.goto(`${BASE}${path}`);
		const wrong = await page.locator('a[href]').evaluateAll((links) =>
			(links as HTMLAnchorElement[])
				.filter((a) => {
					const external = a.protocol.startsWith('http') && a.host !== location.host;
					return external !== (a.target === '_blank');
				})
				.map((a) => a.href)
		);
		expect(wrong).toEqual([]);
	});
}

test('an error shows next to its field and goes away once corrected', async ({ page }) => {
	await page.goto(`${BASE}/contact`, { waitUntil: 'networkidle' });
	await page.fill('#name', 'Playwright Tester');
	// Accepted by the browser, rejected by the server, so nothing is sent
	await page.fill('#email', 'test@example');
	await page.fill('#message', 'Hello from Playwright tests.');
	await page.click('form button[type="submit"]');
	await expect(page.locator('#email-error')).toBeVisible();
	await expect(page.locator('#email')).toBeFocused();
	await page.fill('#email', 'test@example.com');
	await expect(page.locator('#email-error')).toHaveCount(0);
	await expect(page.locator('#message')).toHaveValue('Hello from Playwright tests.');
});

test('the first Tab offers a link past the menu', async ({ page }) => {
	await page.goto(`${BASE}/`);
	await page.keyboard.press('Tab');
	const skip = page.locator('a[href="#main"]');
	await expect(skip).toBeFocused();
	await expect(skip).toBeInViewport();
	await page.keyboard.press('Enter');
	await expect(page.locator('main')).toBeFocused();
});
