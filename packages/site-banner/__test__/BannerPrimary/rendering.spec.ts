import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, TEST_IDS } from './helpers';

test.describe('BannerPrimary — rendering', () => {
  // Одна загрузка Playground: дальше args меняются через `setStoryArgs`. Шаги, убирающие слоты, — в конце.
  test('slots, links and props propagation', async ({ gotoStory, getByTestId, setStoryArgs, isMobile }) => {
    await gotoStory(
      buildStoryOptions({ id: 'promo' }, undefined, { layoutType: isMobile ? 'mobile' : 'desktop', language: 'ru-RU' }),
    );
    const root = getByTestId(TEST_IDS.root);

    await test.step('root', async () => {
      await expect(root).toBeVisible();
      await expect(root).toHaveAttribute('id', 'promo');
      await expect(root).toHaveAttribute('data-type', 'primary');
    });

    for (const slot of [
      TEST_IDS.tags,
      TEST_IDS.title,
      TEST_IDS.buttonPrimary,
      TEST_IDS.buttonSecondary,
      TEST_IDS.media,
      TEST_IDS.erid,
    ]) {
      await test.step(`slot ${slot}`, async () => {
        await expect(getByTestId(slot)).toBeVisible();
      });
    }

    await test.step('tags render one PromoTag per item', async () => {
      await expect(getByTestId(TEST_IDS.tag)).toHaveCount(2);
    });

    await test.step('media image is decorative', async () => {
      await expect(getByTestId(TEST_IDS.image)).toHaveAttribute('alt', '');
    });

    await test.step('href renders buttons as links, default target is _self', async () => {
      const button = getByTestId(TEST_IDS.buttonPrimary);
      await expect(button).toHaveJSProperty('tagName', 'A');
      await expect(button).toHaveAttribute('href', '#connect');
      await expect(button).toHaveAttribute('target', '_self');
      await expect(button).not.toHaveAttribute('rel');
    });

    await test.step('target=_blank adds rel', async () => {
      const button = getByTestId(TEST_IDS.buttonSecondary);
      await expect(button).toHaveAttribute('href', '#details');
      await expect(button).toHaveAttribute('target', '_blank');
      await expect(button).toHaveAttribute('rel', 'noopener noreferrer');
    });

    await test.step('erid tip is the accessible description of the trigger', async () => {
      await expect(getByTestId(TEST_IDS.erid)).toHaveAccessibleDescription('ООО «Облако», erid: 2SDnjdLmZ1k');
    });

    for (const appearance of ['decor', 'brand', 'dark']) {
      await test.step(`appearance=${appearance}`, async () => {
        await setStoryArgs({ appearance });
        await expect(root).toHaveAttribute('data-appearance', appearance);
      });
    }

    await test.step('without second button', async () => {
      await setStoryArgs({ showButtonSecondary: false });
      await expect(getByTestId(TEST_IDS.buttonPrimary)).toBeVisible();
      await expect(getByTestId(TEST_IDS.buttonSecondary)).toHaveCount(0);
    });

    await test.step('CMS tags keep their tooltip when the label is missing or blank', async () => {
      const emptyTags = [{}, { label: ' ', tip: '  ' }];
      await setStoryArgs({
        tags: [
          { tip: 'Для новых клиентов' },
          { label: '  ', tip: 'До 31 декабря' },
          { label: '', tip: 'При оплате картой' },
          { label: 'Акция', tip: 'Условия акции' },
          { label: '\u00a0Только для клиентов\u00a0' },
          ...emptyTags,
        ],
      });
      const triggers = getByTestId(TEST_IDS.questionTooltipTrigger);
      const tags = getByTestId(TEST_IDS.tag);
      await expect(tags).toHaveCount(5);
      await expect(tags.nth(3)).toContainText('Акция');
      await expect(tags.nth(4)).toHaveJSProperty('textContent', '\u00a0Только для клиентов\u00a0');
      await expect(triggers).toHaveCount(4);
      await expect(triggers.nth(0)).toHaveAccessibleName('Подсказка к тегу 1');
      await expect(triggers.nth(1)).toHaveAccessibleName('Подсказка к тегу 2');
      await expect(triggers.nth(2)).toHaveAccessibleName('Подсказка к тегу 3');
      await expect(triggers.nth(3)).toHaveAccessibleName('Подсказка к тегу «Акция»');
      await expect(triggers.nth(0)).toHaveAccessibleDescription('Для новых клиентов');
      await expect(triggers.nth(1)).toHaveAccessibleDescription('До 31 декабря');
      await expect(triggers.nth(2)).toHaveAccessibleDescription('При оплате картой');
      await expect(triggers.nth(3)).toHaveAccessibleDescription('Условия акции');

      await setStoryArgs({ tags: emptyTags });
      await expect(getByTestId(TEST_IDS.tags)).toHaveCount(0);
    });

    await test.step('without tags, media, buttons and erid', async () => {
      await setStoryArgs({ showTags: false, showMedia: false, showButtons: false, showErid: false });
      for (const slot of [TEST_IDS.tags, TEST_IDS.media, TEST_IDS.buttonPrimary, TEST_IDS.erid]) {
        await expect(getByTestId(slot)).toHaveCount(0);
      }
    });
  });

  test('long labels and portrait media fit a narrow column', async ({
    gotoStory,
    getByTestId,
    setStoryArgs,
    isMobile,
  }) => {
    const layoutType = isMobile ? 'mobile' : 'desktop';
    await gotoStory(buildStoryOptions(undefined, undefined, { layoutType, language: 'ru-RU' }));
    const root = getByTestId(TEST_IDS.root);
    await expect(root).toHaveAttribute('data-layout-type', layoutType);
    await root.evaluate(element => {
      element.style.width = '320px';
    });

    const label = 'Предложение'.repeat(15);
    const img = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="400"/>';
    await setStoryArgs({ img, title: label, tags: [{ label, tip: 'Условия' }], buttons: [{ label, href: '#go' }] });
    await expect(getByTestId(TEST_IDS.image)).toHaveJSProperty('naturalHeight', 400);
    const media = getByTestId(TEST_IDS.media);
    await expect(media).toBeVisible();
    expect(await media.evaluate(node => node.getBoundingClientRect().height)).toBeLessThanOrEqual(364);
    const bounds = await root.evaluate(node => {
      const { left, right } = node.getBoundingClientRect();
      return { left, right };
    });
    for (const slot of [TEST_IDS.title, TEST_IDS.tag, TEST_IDS.buttonPrimary]) {
      const element = getByTestId(slot);
      await expect(element).toContainText(label);
      const box = await element.evaluate(node => {
        const { left, right } = node.getBoundingClientRect();
        return { left, right };
      });
      expect(box.left).toBeGreaterThanOrEqual(bounds.left);
      expect(box.right).toBeLessThanOrEqual(bounds.right);
      expect(await element.evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
    }
    await getByTestId(TEST_IDS.questionTooltipTrigger).click({ trial: true });

    if (isMobile) {
      const right = await getByTestId(TEST_IDS.tag).evaluate(node => node.getBoundingClientRect().right);
      const left = await getByTestId(TEST_IDS.erid).evaluate(node => node.getBoundingClientRect().left);
      expect(right).toBeLessThanOrEqual(left);
    } else {
      await setStoryArgs({ title: 'Акция', description: '', showTags: false, showMedia: false, showButtons: false });
      await expect(root).toHaveCSS('height', '192px');
    }
  });
});
