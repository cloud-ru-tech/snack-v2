import { createRequire } from 'module';
import { dirname, join } from 'path';

import { expect, test } from '#playwright-tooling/fixtures';

import { TEST_IDS } from './helpers';

const PLAYGROUND_URL = '/?path=/story/ai-aipager--playground&args=currentItem:3;itemsCount:15;separator:из';

const { resolve: resolvePackage } = createRequire(import.meta.url);
const MANAGER_REACT_SCRIPTS = [
  ['react', 'react.production.min.js'],
  ['react-dom', 'react-dom.production.min.js'],
] as const;

test.beforeEach(async ({ page }) => {
  // UMD-скрипты блокируют загрузку менеджера Storybook. В CI используем React из workspace.
  for (const [packageName, fileName] of MANAGER_REACT_SCRIPTS) {
    const path = join(dirname(resolvePackage(`${packageName}/package.json`)), 'umd', fileName);
    await page.route(`https://unpkg.com/${packageName}@18.2.0/umd/${fileName}`, route =>
      route.fulfill({ path, contentType: 'application/javascript' }),
    );
  }
});

// Проверяем Controls менеджера Storybook: из iframe play эта панель недоступна.
// У сторонних числовых контролов нет наших data-test-id, поэтому используем их строки и нативные роли.
test('component Controls drive the controlled Pager', async ({ page }) => {
  await page.goto(PLAYGROUND_URL, { waitUntil: 'domcontentloaded' });
  const preview = page.frameLocator('#storybook-preview-iframe');
  const label = preview.getByTestId(TEST_IDS.label);
  const previous = preview.getByTestId(TEST_IDS.previous);
  const next = preview.getByTestId(TEST_IDS.next);
  const currentInput = page.getByRole('row').filter({ hasText: 'currentItem' }).getByRole('spinbutton');
  const countInput = page.getByRole('row').filter({ hasText: 'itemsCount' }).getByRole('spinbutton');

  await expect(label).toHaveText('3 из 15');
  await expect(page.getByRole('row').filter({ has: page.getByText('label', { exact: true }) })).toHaveCount(0);
  await expect(page.getByRole('row').filter({ has: page.getByText('position', { exact: true }) })).toHaveCount(0);
  await previous.click();
  await expect(label).toHaveText('2 из 15');
  await expect(currentInput).toHaveValue('2');
  await next.click();
  await next.click();
  await expect(label).toHaveText('4 из 15');
  await expect(countInput).toHaveValue('15');

  await countInput.fill('20');
  await expect(label).toHaveText('4 из 20');
  await currentInput.fill('20');
  await expect(label).toHaveText('20 из 20');
  await expect(preview.getByTestId(TEST_IDS.root)).toHaveAttribute('data-position', 'last');
  await expect(next).toBeDisabled();
  await previous.click();
  await expect(label).toHaveText('19 из 20');

  await currentInput.fill('1');
  await expect(label).toHaveText('1 из 20');
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();
  await currentInput.fill('20');
  await expect(label).toHaveText('20 из 20');
  await countInput.fill('1');
  await expect(label).toHaveText('1 из 1');
  await expect(previous).toBeDisabled();
  await expect(next).toBeDisabled();

  await countInput.fill('15');
  await currentInput.fill('3');
  await expect(label).toHaveText('3 из 15');
  const separatorInput = page.getByRole('row').filter({ hasText: 'separator' }).getByRole('textbox');
  await separatorInput.fill('/');
  await expect(label).toHaveText('3 / 15');
  await next.click();
  await expect(label).toHaveText('4 / 15');
  await expect(countInput).toHaveValue('15');
  await expect(previous).toBeEnabled();
  await expect(next).toBeEnabled();
});

// Менеджер и preview обмениваются результатами play через канал iframe.
// Изолированный Vitest не воспроизводит ошибки этого обмена и статуса Interactions.
test('Interaction story reports PASS in the Storybook manager', async ({ page }) => {
  await page.addInitScript(() => {
    type Result = { done: boolean; status?: string; failures: string[] };
    type Channel = { on(event: string, listener: (payload: unknown) => void): void };
    const scope = window as unknown as { __PAGER_PLAY_RESULT__?: Result };
    scope.__PAGER_PLAY_RESULT__ = { done: false, failures: [] };

    const recordFailure = (payload: unknown) => {
      const errors = Array.isArray(payload) ? payload : [payload];
      for (const error of errors) {
        scope.__PAGER_PLAY_RESULT__?.failures.push(
          ((error as { message?: string })?.message ?? String(error)).split('\n')[0],
        );
      }
    };
    let channel: Channel | undefined;
    Object.defineProperty(window, '__STORYBOOK_ADDONS_CHANNEL__', {
      configurable: true,
      get: () => channel,
      set(next: Channel | undefined) {
        channel = next;
        next?.on('playFunctionThrewException', recordFailure);
        next?.on('unhandledErrorsWhilePlaying', recordFailure);
        next?.on('storyFinished', payload => {
          const finished = payload as { storyId?: string; status?: string };
          if (finished.storyId === 'ai-aipager-tests-interaction--interaction-test' && scope.__PAGER_PLAY_RESULT__) {
            scope.__PAGER_PLAY_RESULT__.status = finished.status;
            scope.__PAGER_PLAY_RESULT__.done = true;
          }
        });
      },
    });
  });
  await page.goto(PLAYGROUND_URL, { waitUntil: 'domcontentloaded' });
  const canvas = page.frameLocator('#storybook-preview-iframe');
  await expect(canvas.getByTestId(TEST_IDS.label)).toHaveText('3 из 15');
  await canvas.getByTestId(TEST_IDS.next).click();
  await expect(canvas.getByTestId(TEST_IDS.label)).toHaveText('4 из 15');
  await page.getByRole('button', { name: 'Tests', exact: true }).click();
  await page.getByRole('button', { name: 'Interaction', exact: true }).click();
  await page.getByRole('link', { name: 'Interaction Test', exact: true }).click();
  const iframe = await page.locator('#storybook-preview-iframe').elementHandle();
  const preview = await iframe?.contentFrame();
  if (!preview) throw new Error('Storybook preview iframe is missing');
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const result = await preview
      .waitForFunction(
        () => {
          const state = (
            window as unknown as { __PAGER_PLAY_RESULT__?: { done: boolean; status?: string; failures: string[] } }
          ).__PAGER_PLAY_RESULT__;
          return state?.done ? state : null;
        },
        undefined,
        { timeout: 20000 },
      )
      .then(handle => handle.jsonValue());

    if (!result) throw new Error('Storybook play result is missing');
    expect(result.failures).toEqual([]);
    expect(result.status).toBe('success');
    if (attempt === 0) {
      await preview.evaluate(() => {
        (window as unknown as { __PAGER_PLAY_RESULT__: { done: boolean; failures: string[] } }).__PAGER_PLAY_RESULT__ =
          {
            done: false,
            failures: [],
          };
      });
      await page.getByRole('button', { name: 'Reload story', exact: true }).click();
    }
  }
});

// CSS :focus-visible зависит от доверенных событий браузера, поэтому этот кейс не выполняется синтетическим userEvent.tab в play.
test('real keyboard focus opens arrow tooltips after pointer input', async ({ page }) => {
  await page.goto(PLAYGROUND_URL, { waitUntil: 'domcontentloaded' });
  const preview = page.frameLocator('#storybook-preview-iframe');
  const previous = preview.getByTestId(TEST_IDS.previous);
  const next = preview.getByTestId(TEST_IDS.next);
  await expect(preview.getByTestId(TEST_IDS.label)).toHaveText('3 из 15');
  await next.click();
  await expect(preview.getByTestId(TEST_IDS.label)).toHaveText('4 из 15');
  await page.mouse.move(0, 0);
  await expect(preview.getByTestId(TEST_IDS.nextTooltip)).not.toBeVisible();

  await page.keyboard.press('Shift+Tab');
  await expect(previous).toBeFocused();
  await expect(previous).toHaveJSProperty('disabled', false);
  expect(await previous.evaluate(element => element.matches(':focus-visible'))).toBe(true);
  await expect(preview.getByTestId(TEST_IDS.previousTooltip)).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(next).toBeFocused();
  expect(await next.evaluate(element => element.matches(':focus-visible'))).toBe(true);
  await expect(preview.getByTestId(TEST_IDS.nextTooltip)).toBeVisible();
});
