import { expect, test } from '#playwright-tooling/fixtures';

import { buildStoryOptions, SLIDER_STORIES, TEST_IDS } from './helpers';

test.describe('Slider — rendering', () => {
  test('renders root', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions());
    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
  });

  test('disabled renders', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions({ disabled: true }));
    await expect(getByTestId(TEST_IDS.root)).toBeVisible();
  });

  test('the handle stays above the last tick near the maximum', async ({ gotoStory, getByTestId }) => {
    await gotoStory(buildStoryOptions(undefined, SLIDER_STORIES.diskSize));
    const handle = getByTestId(TEST_IDS.handle);
    await expect(handle).toHaveAttribute('aria-valuenow', '16348');
    const label = getByTestId(TEST_IDS.root).getByText('16384 ГБ', { exact: true });
    const right = await label.evaluate(el => el.getBoundingClientRect().right);
    const coversTick = await handle.evaluate((el, right) => {
      const { bottom } = el.getBoundingClientRect();
      return el.contains(document.elementFromPoint(right - 1, bottom - 1));
    }, right);
    expect(coversTick).toBe(true);
  });

  for (const reverse of [false, true]) {
    test(`keeps the only value inside the field at the handle (reverse=${reverse})`, async ({
      gotoStory,
      getByTestId,
    }) => {
      await gotoStory(
        buildStoryOptions({ min: 16384, max: 16384, showMarks: true, marks: { 16384: '16384' }, reverse }),
      );
      const slider = getByTestId(TEST_IDS.root);
      const mark = slider.getByText('16384', { exact: true });
      await expect(mark).toBeVisible();
      const readEdge = (el: Element, reverse: boolean) => el.getBoundingClientRect()[reverse ? 'right' : 'left'];
      const boundary = await slider.evaluate(readEdge, reverse);
      expect(await mark.evaluate(readEdge, reverse)).toBeCloseTo(boundary, 0);
      expect(await mark.evaluate(el => el.scrollWidth === el.clientWidth)).toBe(true);
      const handleCenter = await slider.getByRole('slider').evaluate(el => {
        const { left, width } = el.getBoundingClientRect();
        return left + width / 2;
      });
      expect(handleCenter).toBeCloseTo(boundary, 0);
    });

    test(`long labels fit between adjacent marks after resize (reverse=${reverse})`, async ({
      gotoStory,
      getByTestId,
    }) => {
      const marks = { 0: '100000000001', 25: '200000000002', 35: '300000000003', 100: '400000000004' };
      await gotoStory(buildStoryOptions({ showMarks: true, marks, reverse, marksEqualSpacing: reverse }));
      const slider = getByTestId(TEST_IDS.root);
      const labels = slider.getByText(/^\d{12}$/);
      await expect(labels).toHaveCount(4);

      for (const width of [180, 900]) {
        await slider.evaluate((el, px) => (el.style.width = `${px}px`), width);
        const left = await slider.evaluate(el => el.getBoundingClientRect().left);
        const boxes = await labels.evaluateAll(elements =>
          elements
            .map(el => {
              const { left, right } = el.getBoundingClientRect();
              return { left, right, truncated: el.scrollWidth > el.clientWidth, title: el.getAttribute('title') };
            })
            .sort((a, b) => a.left - b.left),
        );
        expect(boxes[0].left).toBeCloseTo(left, 0);
        expect(boxes[3].right).toBeCloseTo(left + width, 0);
        expect(boxes.map(box => box.title)).toEqual(reverse ? Object.values(marks).reverse() : Object.values(marks));
        expect(boxes.some(box => box.truncated)).toBe(width === 180);
        for (let index = 1; index < boxes.length; index++) {
          expect(boxes[index].left).toBeGreaterThan(boxes[index - 1].right);
        }
      }
    });
  }
});
