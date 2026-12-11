import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS, WELCOME_TOUR_STORIES } from './helpers';

// Только browser-specific сценарии из закрытого списка e2e-testing-standard.md (п.5,
// клик по оверлею вне портала): реакция на клик, hit-testing поверх выреза и всплытие
// нативного события до документа. Клики по кнопкам подсказки живут в play-функции
// InteractionTest, focus-trap — в keyboard.spec.

test.describe('WelcomeTour — interaction', () => {
  test('overlay click does not close the tour', async ({ page, gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await getByTestId(TEST_IDS.triggerOpen).click();

    const hint = getByTestId(TEST_IDS.hint);
    await expect(hint).toBeVisible();

    // Угол вьюпорта — заведомо оверлей: подсказка и вырез вокруг целевого
    // элемента находятся в центре страницы.
    await page.mouse.click(5, 5);

    await expect(hint).toBeVisible();
  });

  test('overlay press does not reach the page', async ({ page, gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await getByTestId(TEST_IDS.triggerOpen).click();
    await expect(getByTestId(TEST_IDS.hint)).toBeVisible();

    // Слои страницы закрываются по нажатию мимо себя — обработчиком на документе.
    // Факт отмечаем атрибутом: настоящий поток событий указателя даёт только браузер.
    await page.evaluate(() => {
      document.body.dataset.pressReachedPage = 'no';
      document.addEventListener('pointerdown', () => {
        document.body.dataset.pressReachedPage = 'yes';
      });
    });

    // Угол вьюпорта — заведомо оверлей: подсказка и вырез находятся в центре страницы.
    await page.mouse.click(5, 5);

    await expect(page.locator('body')).toHaveAttribute('data-press-reached-page', 'no');
  });

  test('only the highlighted button can receive clicks when blocking is disabled', async ({
    gotoStory,
    getByTestId,
  }) => {
    await gotoStory(buildStoryOptions(undefined, WELCOME_TOUR_STORIES.buttonTarget));
    const target = getByTestId(TEST_IDS.targetButton);
    const trigger = getByTestId(TEST_IDS.triggerOpen);
    const hint = getByTestId(TEST_IDS.hint);

    await trigger.click();
    await expect(hint).toBeVisible();
    // Клик по координатам кнопки проверяет, перехватил ли нажатие оверлей.
    await target.click({ force: true });
    await expect(target).toHaveText('В корзину (0)');
    await expect(hint).toBeVisible();

    await getByTestId(TEST_IDS.closeIcon).click();
    await expect(hint).not.toBeAttached();
    await getByTestId(TEST_IDS.triggerOpenInteractive).click();
    await expect(hint).toBeVisible();

    // Кнопка запуска за пределами подсветки не должна включить блокировку.
    await trigger.click({ force: true });
    await target.click();
    await expect(target).toHaveText('В корзину (1)');
    await expect(hint).toBeVisible();
  });

  test('spotlight blocks an item in a separate portal until the tour closes', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    const target = getByTestId(TEST_IDS.target(0));
    await target.evaluate(element => {
      const rect = element.getBoundingClientRect();
      const item = document.createElement('button');
      item.dataset.testId = 'portaled-list-item';
      Object.assign(item.style, {
        position: 'fixed',
        top: `${rect.top}px`,
        left: `${rect.left}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        zIndex: '1000',
      });
      item.addEventListener('click', () => item.setAttribute('data-clicked', 'true'));
      document.body.append(item);
    });

    await getByTestId(TEST_IDS.triggerOpen).click();
    const hint = getByTestId(TEST_IDS.hint);
    await expect(hint).toBeVisible();

    // Клик по координатам цели, даже когда её перекрывает подсветка.
    const item = getByTestId('portaled-list-item');
    await item.click({ force: true });
    await expect(item).not.toHaveAttribute('data-clicked', 'true');
    await expect(hint).toBeVisible();

    await getByTestId(TEST_IDS.closeIcon).click();
    await expect(hint).not.toBeAttached();
    await item.click();
    await expect(item).toHaveAttribute('data-clicked', 'true');
  });

  test('pressing hint content does not dismiss an open list', async ({ page, gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await getByTestId(TEST_IDS.triggerOpen).click();
    await expect(getByTestId(TEST_IDS.hint)).toBeVisible();

    await page.evaluate(() => {
      const dismiss = () => document.body.setAttribute('data-dismissed', 'true');
      // Floating UI при обработке outside press на capture подписывается на саму цель.
      document.addEventListener(
        'pointerdown',
        event => event.target?.addEventListener('pointerdown', dismiss, { once: true }),
        true,
      );
      document.addEventListener('click', dismiss);
    });
    await getByTestId(TEST_IDS.content).click();
    await expect(page.locator('body')).not.toHaveAttribute('data-dismissed', 'true');
    await getByTestId(TEST_IDS.nextButton).click();
    await expect(getByTestId(TEST_IDS.backButton)).toBeVisible();
  });
});
