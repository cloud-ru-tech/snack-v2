import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, COPY_LINE_KEY_COMBOS, TEST_IDS } from './helpers';

test.describe('CopyLine — rendering', () => {
  test.describe('render', () => {
    test('renders with default props', async ({ gotoStory, getByTestId }) => {
      await gotoStory(buildStoryOptions());

      await expect(getByTestId(TEST_IDS.copyLine.root)).toBeVisible();
      await expect(getByTestId(TEST_IDS.copyLine.copyButton)).toHaveAttribute('data-size', 's');
    });

    test('renders content text', async ({ gotoStory, getByTestId }) => {
      await gotoStory(buildStoryOptions({ content: 'visible-payload' }));

      await expect(getByTestId(TEST_IDS.copyLine.root)).toContainText('visible-payload');
    });

    test('applies custom className', async ({ gotoStory, getByTestId }) => {
      await gotoStory(buildStoryOptions({ className: 'custom-line' }));

      await expect(getByTestId(TEST_IDS.copyLine.root)).toHaveClass(/custom-line/);
    });

    test('exposes inner copy button', async ({ gotoStory, getByTestId }) => {
      await gotoStory(buildStoryOptions({ copyButtonHideStrategy: 'never' }));

      await expect(getByTestId(TEST_IDS.copyLine.copyButton)).toBeVisible();
    });
  });

  test('updates the copy button size', async ({ gotoStory, getByTestId, setStoryArgs }) => {
    const content = 'button-size-test';
    await gotoStory(buildStoryOptions({ content, copyButtonHideStrategy: 'never' }));
    const button = getByTestId(TEST_IDS.copyLine.copyButton);
    const text = getByTestId(TEST_IDS.copyLine.root).getByText(content, { exact: true });
    const typography = await text.evaluate(element => {
      const { fontSize, lineHeight } = getComputedStyle(element);
      return { fontSize, lineHeight };
    });
    for (const buttonSize of ['m', 'l', 's']) {
      await setStoryArgs({ buttonSize });
      await expect(button).toHaveAttribute('data-size', buttonSize);
      await expect(text).toHaveCSS('font-size', typography.fontSize);
      await expect(text).toHaveCSS('line-height', typography.lineHeight);
    }
  });

  test('props propagation', async ({ gotoStory, getByTestId }) => {
    for (const { copyButtonHideStrategy } of COPY_LINE_KEY_COMBOS) {
      await gotoStory(buildStoryOptions({ copyButtonHideStrategy }));

      await expect(getByTestId(TEST_IDS.copyLine.root)).toHaveAttribute(
        'data-copy-button-hide-strategy',
        copyButtonHideStrategy,
      );
    }
  });

  test.describe('states', () => {
    test('shows the button on mobile until the mobile preset is overridden', async ({
      gotoStory,
      getByTestId,
      setStoryArgs,
    }) => {
      await gotoStory({ ...buildStoryOptions(), globals: { layoutType: 'mobile' } });
      const button = getByTestId(TEST_IDS.copyLine.copyButton);
      await expect(button).toBeVisible();

      await setStoryArgs({ layoutPresets: { mobile: { copyButtonHideStrategy: 'hover' } } });
      await expect(button).toBeHidden();
    });

    for (const buttonSize of ['s', 'm', 'l']) {
      test(`keeps the line height when hovering a ${buttonSize} copy button`, async ({
        page,
        gotoStory,
        getByTestId,
      }) => {
        await gotoStory(buildStoryOptions({ copyButtonHideStrategy: 'hover', buttonSize }));
        const root = getByTestId(TEST_IDS.copyLine.root);
        const button = getByTestId(TEST_IDS.copyLine.copyButton);

        await expect(button).toBeHidden();
        const initialHeight = await root.evaluate(element => getComputedStyle(element).height);

        await root.hover();
        await expect(button).toBeVisible();
        await expect(button).toHaveCSS('height', initialHeight);
        await expect(root).toHaveCSS('height', initialHeight);

        await page.mouse.move(0, 0);
        await expect(button).toBeHidden();
        await expect(root).toHaveCSS('height', initialHeight);
      });
    }

    test('never strategy keeps button always visible', async ({ gotoStory, getByTestId }) => {
      await gotoStory(buildStoryOptions({ copyButtonHideStrategy: 'never' }));

      const copyBtn = getByTestId(TEST_IDS.copyLine.copyButton);

      await expect(copyBtn).toBeVisible();
    });
  });
});
