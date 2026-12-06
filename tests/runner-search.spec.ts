import { test, expect } from './fixtures';
import AxeBuilder from '@axe-core/playwright';

// =============================================================================
// Find a runner (src/components/RunnerSearch.astro) and the course page's
// "On this page" chips (src/components/JumpNav.astro)
// =============================================================================
// The search loads /runners.json on focus and lists matching runners as links.
// Names are read from the list itself so the test does not hard-code a person
// who might ask to be removed (public-data-policy.json).
// =============================================================================

test.describe('find a runner', () => {
  test('typing part of a name lists links to runner pages', async ({ page }) => {
    await page.goto('/results/', { waitUntil: 'load' });
    const list = (await (await page.request.get('/runners.json')).json()) as {
      n: string;
      s: string;
    }[];
    expect(list.length).toBeGreaterThan(100);
    const someone = list.find((r) => r.n.split(' ').length >= 2)!;
    const [first, last] = someone.n.split(' ');

    const input = page.getByLabel('Find a runner');
    await input.click();
    // First word plus the start of the last name, the way people actually type.
    await input.fill(`${first} ${last.slice(0, 3)}`);
    const hit = page.locator('.runner-search__results a', { hasText: someone.n });
    await expect(hit.first()).toHaveAttribute('href', `/runners/${someone.s}/`);
    await expect(page.locator('.runner-search__status')).not.toBeEmpty();

    // Arrow Down moves into the matches; Escape clears.
    await input.press('ArrowDown');
    await expect(page.locator('.runner-search__results a').first()).toBeFocused();
    await input.focus();
    await input.press('Escape');
    await expect(input).toHaveValue('');
    await expect(page.locator('.runner-search__results')).toBeHidden();

    const axe = await new AxeBuilder({ page }).include('[data-runner-search]').analyze();
    expect(axe.violations).toEqual([]);
  });

  test('no match says so', async ({ page }) => {
    await page.goto('/results/', { waitUntil: 'load' });
    await page.getByLabel('Find a runner').fill('zzqxv');
    await expect(page.locator('.runner-search__status')).toContainText('No runner on file');
  });
});

test.describe('on this page chips', () => {
  test('/course/ chips point at headings that exist', async ({ page }) => {
    await page.goto('/course/', { waitUntil: 'load' });
    const chips = page.getByRole('navigation', { name: 'On this page' }).getByRole('link');
    expect(await chips.count()).toBeGreaterThanOrEqual(5);
    for (const href of await chips.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
      await expect(page.locator(href!)).toHaveCount(1);
    }
  });

  test('a short page gets no chips', async ({ page }) => {
    await page.goto('/contact/', { waitUntil: 'load' });
    await expect(page.getByRole('navigation', { name: 'On this page' })).toHaveCount(0);
  });
});
