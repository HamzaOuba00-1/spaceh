import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { BASE_URLS } from '../../playwright.config';
import { watchPage } from './helpers';
import { VIEWPORTS } from './viewports';

for (const [build, baseURL] of Object.entries(BASE_URLS)) {
  for (const vp of VIEWPORTS) {
    test.describe(`${build} @ ${vp.name}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height }, hasTouch: vp.mobile });

      test.beforeEach(async ({ page }) => {
        await page.goto(baseURL);
        await page.evaluate(() => document.fonts.ready);
      });

      test('no horizontal overflow or clipped content', async ({ page }) => {
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBe(0);
        const clipped = await page.locator('body *:visible').evaluateAll((els) =>
          els
            .filter((el) => {
              const style = getComputedStyle(el);
              return (
                style.overflow !== 'visible' &&
                style.textOverflow !== 'ellipsis' &&
                el.scrollWidth > el.clientWidth + 1 &&
                !el.closest('.sr-only, [aria-hidden="true"]')
              );
            })
            .map((el) => el.className || el.tagName),
        );
        expect(clipped).toEqual([]);
      });

      test('interactive targets are at least 44 × 44 px', async ({ page }) => {
        const small = await page.locator('a:visible, button:visible').evaluateAll((els) =>
          els
            .filter((el) => {
              const rect = el.getBoundingClientRect();
              return !el.classList.contains('skip-link') && (rect.width < 44 || rect.height < 44);
            })
            .map((el) => el.textContent?.trim() || el.tagName),
        );
        expect(small).toEqual([]);
      });

      test('no accessibility violations (axe, WCAG 2.2 AA)', async ({ page }) => {
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
          .analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([]);
      });

      if (build === 'fixtures') {
        test('the card identity, title and actions have separate space', async ({ page }) => {
          const overlaps = await page.locator('.card').evaluateAll((cards) => {
            return cards
              .filter((card) => {
                const bounds = (selector: string) => {
                  const element = card.querySelector(selector);
                  if (!element) throw new Error(`Missing card element ${selector}`);
                  return element.getBoundingClientRect();
                };
                const header = bounds('.card-header');
                const logo = bounds('.card-logo');
                const category = bounds('.card-category-tag');
                const heading = bounds('.card-heading .card-title');
                const status = bounds('.status');
                const body = bounds('.card-content');
                const actions = bounds('.card-actions');
                const separateStatus =
                  heading.right <= status.left + 1 || heading.bottom <= status.top + 1;
                return (
                  logo.right > category.left + 1 ||
                  !separateStatus ||
                  header.bottom > body.top + 1 ||
                  body.bottom > actions.top + 1
                );
              })
              .map((card) => card.getAttribute('aria-labelledby'));
          });
          expect(overlaps).toEqual([]);
        });
      }
    });
  }
}

test.describe('behaviour', () => {
  test('loads without errors, failed assets or third-party requests', async ({ page }) => {
    const problems = watchPage(page, BASE_URLS.site);
    await page.goto(BASE_URLS.site);
    await page.waitForLoadState('networkidle');
    expect(problems).toEqual([]);
  });

  test('skip link focuses the content', async ({ page, browserName }) => {
    await page.goto(BASE_URLS.site);
    const skipLink = page.locator('.skip-link');
    // WebKit's platform setting can omit links from the sequential tab order.
    if (browserName === 'webkit') await skipLink.focus();
    else await page.keyboard.press('Tab');
    await expect(skipLink).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeFocused();
  });

  test('category filters update the list and count', async ({ page }) => {
    await page.goto(BASE_URLS.fixtures);
    const data = page.getByRole('button', { name: 'Data', exact: true });
    await data.click();
    await expect(data).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.card-cell:visible')).toHaveCount(1);
    await expect(page.locator('[data-count]')).toHaveText('1 app');
    await page.getByRole('button', { name: 'All apps' }).click();
    await expect(data).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('.card-cell:visible')).toHaveCount(3);
    await expect(page.locator('[data-count]')).toHaveText('3 apps');
  });

  test('the homepage opens directly on the application catalogue', async ({ page }) => {
    await page.goto(BASE_URLS.site);
    await expect(page.locator('body')).not.toContainText('spaceh.online');
    await expect(page.getByRole('searchbox')).toHaveCount(0);
    await expect(page.getByText('About', { exact: true })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'My apps' })).toBeInViewport();
    await expect(page.locator('.catalogue-illustration img')).toBeInViewport();
    await expect(page.getByRole('heading', { name: 'VéloFlow', exact: true })).toBeVisible();
    const card = page.getByRole('article', { name: 'VéloFlow' });
    const logo = card.locator('.card-logo img');
    await expect(card.locator('img')).toHaveCount(1);
    await expect(logo).toHaveAttribute('src', '/projects/veloflow-logo.png');
    await logo.scrollIntoViewIfNeeded();
    await expect
      .poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
    await expect(page.getByRole('link', { name: /Open app VéloFlow/ })).toHaveAttribute(
      'href',
      'https://veloflow.spaceh.online',
    );
  });

  test('without JavaScript, every app remains available', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(BASE_URLS.fixtures);
    await expect(page.getByRole('link', { name: /Open app/ })).toHaveCount(3);
    await expect(page.getByRole('link', { name: /Source code Short/ })).toBeVisible();
    await expect(page.locator('[data-category-filters]')).toBeHidden();
    await expect(page.getByRole('link', { name: 'Contact' })).toBeHidden();
    await context.close();
  });

  test('project details open as a dialog and restore focus on close', async ({ page }) => {
    await page.goto(BASE_URLS.site);
    const details = page.getByRole('button', { name: /Details.*VéloFlow/ });
    await details.click();
    const dialog = page.getByRole('dialog', { name: 'VéloFlow' });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('.dialog-logo img')).toHaveAttribute(
      'src',
      '/projects/veloflow-logo.png',
    );
    await expect(dialog.getByRole('heading', { name: 'How it works' })).toBeVisible();
    await expect(
      dialog.getByRole('listitem').filter({ hasText: /fresh forecasts every 10 minutes/ }),
    ).toBeVisible();
    await expect(dialog.getByText(/29% better than/)).toBeVisible();
    await expect(dialog.getByRole('list', { name: 'Tech stack' })).toBeVisible();
    await expect(dialog.getByRole('link', { name: /Source code/ })).toBeVisible();
    await expect(dialog.getByText('App screenshot', { exact: true })).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(details).toBeFocused();
    await details.click();
    await dialog.getByRole('button', { name: 'Close details' }).click();
    await expect(dialog).toBeHidden();
    await details.click();
    await page.mouse.click(2, 2);
    await expect(dialog).toBeHidden();
    await expect(details).toBeFocused();
  });

  test('project details keep the close and app buttons in view while scrolling', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 580 });
    await page.goto(BASE_URLS.site);
    await page.getByRole('button', { name: /Details.*VéloFlow/ }).click();
    const dialog = page.getByRole('dialog');
    const content = dialog.getByRole('region', { name: 'Project overview' });
    await content.evaluate((element) => {
      element.scrollTop = element.scrollHeight;
    });
    await expect.poll(() => content.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
    await expect(dialog.getByRole('button', { name: 'Close details' })).toBeInViewport();
    await expect(dialog.getByRole('link', { name: /Open app/ })).toBeInViewport();
  });

  test('contact and external links work', async ({ page }) => {
    await page.goto(BASE_URLS.fixtures);
    await expect(page.locator('a[data-email-user]')).toHaveAttribute(
      'href',
      /^mailto:[^@]+@[^@]+$/,
    );
    const links = await page
      .locator('a[href^="https:"]')
      .evaluateAll((els) =>
        els.map((a) => ({ target: a.getAttribute('target'), rel: a.getAttribute('rel') })),
      );
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link).toEqual({ target: '_blank', rel: 'noopener' });
  });
});
