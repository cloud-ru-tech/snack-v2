import { BannerSecondary, BannerSecondaryProps } from '@ds/site-banner';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { DESCRIPTION, ERID, PRIMARY_BUTTON, SAMPLE_IMAGE, SECONDARY_BUTTON, TITLE } from '../../fixtures';
import { TEST_IDS } from '../../testIds';

type StoryProps = BannerSecondaryProps & {
  onPrimaryClick(): void;
  onSecondaryClick(): void;
};

const meta: Meta<StoryProps> = {
  title: 'Site/Banner/BannerSecondary/Tests/Interaction',
  component: BannerSecondary,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    title: TITLE,
    description: DESCRIPTION,
    img: SAMPLE_IMAGE,
    erid: ERID,
    onPrimaryClick: fn(),
    onSecondaryClick: fn(),
    'data-test-id': TEST_IDS.bannerSecondary.root,
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: ({ onPrimaryClick, onSecondaryClick, ...args }) => (
    <DemoPage>
      <DemoPanel width='fluid'>
        <DemoTitle>InteractionTest</DemoTitle>
        <DemoHint>
          Подсказка «Реклама» открывается при наведении и фокусе, кнопки вызывают свои обработчики, Tab проходит обе
          кнопки и «Реклама».
        </DemoHint>
        <DemoActions align='start'>
          <BannerSecondary
            {...args}
            buttons={[
              { label: PRIMARY_BUTTON.label, onClick: onPrimaryClick },
              { label: SECONDARY_BUTTON.label, onClick: onSecondaryClick },
            ]}
          />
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

    await step('click: основная и дополнительная кнопки вызывают свои обработчики', async () => {
      await userEvent.click(canvas.getByTestId(TEST_IDS.buttonPrimary));
      await expect(args.onPrimaryClick).toHaveBeenCalledTimes(1);
      await userEvent.click(canvas.getByTestId(TEST_IDS.buttonSecondary));
      await expect(args.onSecondaryClick).toHaveBeenCalledTimes(1);
    });

    await step(
      'keyboard: Tab проходит кнопки и «Реклама», Enter нажимает кнопку, фокус на «Реклама» открывает подсказку',
      async () => {
        (canvasElement.ownerDocument.activeElement as HTMLElement | null)?.blur();

        await userEvent.tab();
        await expect(canvas.getByTestId(TEST_IDS.buttonPrimary)).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        await expect(args.onPrimaryClick).toHaveBeenCalledTimes(2);

        await userEvent.tab();
        await expect(canvas.getByTestId(TEST_IDS.buttonSecondary)).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        await expect(args.onSecondaryClick).toHaveBeenCalledTimes(2);

        await userEvent.tab();
        await expect(canvas.getByTestId(TEST_IDS.erid)).toHaveFocus();
        await waitFor(() => expect(page.getByTestId(TEST_IDS.eridTip)).toBeVisible());
      },
    );
  },
};
