import { VISUAL_BASELINE_PROJECT } from '#playwright-tooling/constants/projects';
import { test } from '#playwright-tooling/fixtures';
import { assertInteractionStatesSnapshot, assertVisualMatrixSnapshot } from '#playwright-tooling/utils';

import { buildStoryOptions, COPY_BUTTON_STORIES, TEST_IDS } from './helpers';

test.describe('CopyButton — visual regression', () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== VISUAL_BASELINE_PROJECT,
      `Visual baselines are ${VISUAL_BASELINE_PROJECT}-only`,
    );
  });

  test('visual-matrix', async ({ page, gotoStory, waitForFonts }) => {
    await gotoStory(buildStoryOptions(undefined, COPY_BUTTON_STORIES.visualMatrix));
    await waitForFonts();

    await assertVisualMatrixSnapshot(page);
  });

  test('interaction states (default × hover × focus)', async ({ page, gotoStory, getByTestId, waitForFonts }) => {
    await gotoStory(buildStoryOptions({ valueToCopy: 'abcdef0123456789'.repeat(6) }));
    await waitForFonts();

    const target = getByTestId(TEST_IDS.copyButton.root);
    const frame = target.or(page.getByRole('tooltip'));
    await assertInteractionStatesSnapshot(page, {
      target,
      frame: [frame.first(), frame.last()],
    });
  });
});
