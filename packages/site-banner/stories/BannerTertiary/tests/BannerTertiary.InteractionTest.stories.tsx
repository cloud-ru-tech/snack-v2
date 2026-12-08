import { BannerTertiary, BannerTertiaryProps } from '@ds/site-banner';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { DESCRIPTION, ERID, PRIMARY_BUTTON, SAMPLE_IMAGE, TITLE } from '../../fixtures';
import { TEST_IDS } from '../../testIds';

type StoryProps = BannerTertiaryProps & {
  onButtonClick(): void;
};

const meta: Meta<StoryProps> = {
  title: 'Site/Banner/BannerTertiary/Tests/Interaction',
  component: BannerTertiary,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    title: TITLE,
    description: DESCRIPTION,
    img: SAMPLE_IMAGE,
    erid: ERID,
    onButtonClick: fn(),
    'data-test-id': TEST_IDS.bannerTertiary.root,
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: ({ onButtonClick, ...args }) => (
    <DemoPage>
      <DemoPanel width='fluid'>
        <DemoTitle>InteractionTest</DemoTitle>
        <DemoHint>
          Подсказка «Реклама» открывается при наведении и фокусе, кнопка вызывает обработчик, Tab проходит кнопку и
          «Реклама».
        </DemoHint>
        <DemoActions align='start'>
          <BannerTertiary {...args} button={{ label: PRIMARY_BUTTON.label, onClick: onButtonClick }} />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    // Подсказка рендерится порталом вне canvas.
    const page = within(canvasElement.ownerDocument.body);

    await step('hover: «Реклама» открывает подсказку erid', async () => {
      await userEvent.hover(canvas.getByTestId(TEST_IDS.erid));
      await waitFor(() => expect(page.getByTestId(TEST_IDS.eridTip)).toBeVisible());
      await userEvent.unhover(canvas.getByTestId(TEST_IDS.erid));
      await waitFor(() => expect(page.queryByTestId(TEST_IDS.eridTip)).toBeNull());
    });

    await step('click: кнопка вызывает обработчик', async () => {
      await userEvent.click(canvas.getByTestId(TEST_IDS.buttonPrimary));
      await expect(args.onButtonClick).toHaveBeenCalledTimes(1);
    });

    await step(
      'keyboard: Tab проходит кнопку и «Реклама», Enter нажимает кнопку, фокус на «Реклама» открывает подсказку',
      async () => {
        (canvasElement.ownerDocument.activeElement as HTMLElement | null)?.blur();

        await userEvent.tab();
        await expect(canvas.getByTestId(TEST_IDS.buttonPrimary)).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        await expect(args.onButtonClick).toHaveBeenCalledTimes(2);

        await userEvent.tab();
        await expect(canvas.getByTestId(TEST_IDS.erid)).toHaveFocus();
        await waitFor(() => expect(page.getByTestId(TEST_IDS.eridTip)).toBeVisible());
      },
    );
  },
};
