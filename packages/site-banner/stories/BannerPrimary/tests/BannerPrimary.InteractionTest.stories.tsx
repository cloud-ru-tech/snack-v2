import { BannerPrimary, BannerPrimaryProps } from '@ds/site-banner';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { DESCRIPTION, ERID, SAMPLE_IMAGE, TAGS, TITLE } from '../../fixtures';
import { TEST_IDS } from '../../testIds';

type StoryProps = BannerPrimaryProps & {
  onPrimaryClick(): void;
  onSecondaryClick(): void;
};

const meta: Meta<StoryProps> = {
  title: 'Site/Banner/BannerPrimary/Tests/Interaction',
  component: BannerPrimary,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    title: TITLE,
    description: DESCRIPTION,
    img: SAMPLE_IMAGE,
    tags: TAGS,
    erid: { tip: <p>{ERID.tip}</p> },
    onPrimaryClick: fn(),
    onSecondaryClick: fn(),
    'data-test-id': TEST_IDS.bannerPrimary.root,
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
          Подсказки «Реклама» и тега открываются при наведении, кнопки вызывают свои обработчики, Tab проходит «?» тега,
          обе кнопки и «Реклама», фокус на «?» и «Реклама» открывает подсказки.
        </DemoHint>
        <DemoActions align='start'>
          <BannerPrimary
            {...args}
            buttons={[
              { label: 'Подключить', onClick: onPrimaryClick },
              { label: 'Узнать больше', onClick: onSecondaryClick },
            ]}
          />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    // Подсказки рендерятся порталом вне canvas.
    const page = within(canvasElement.ownerDocument.body);

    await step('hover: «Реклама» открывает подсказку erid', async () => {
      const advertiser = String(ERID.tip);
      await expect(page.queryByText(advertiser)).toBeNull();
      await userEvent.hover(canvas.getByTestId(TEST_IDS.erid));
      await waitFor(() => expect(page.getByTestId(TEST_IDS.eridTip)).toBeVisible());
      await expect(page.getAllByText(advertiser)).toHaveLength(1);
      await expect(canvas.getByTestId(TEST_IDS.erid)).toHaveAccessibleDescription(advertiser);
      await userEvent.unhover(canvas.getByTestId(TEST_IDS.erid));
      await waitFor(() => expect(page.queryByTestId(TEST_IDS.eridTip)).toBeNull());
    });

    await step('hover: иконка «?» тега открывает подсказку тега', async () => {
      const tagTooltip = within(canvas.getByTestId(TEST_IDS.tagTooltip));
      await userEvent.hover(tagTooltip.getByTestId(TEST_IDS.questionTooltipTrigger));
      await waitFor(() => expect(page.getByTestId(TEST_IDS.tagTip)).toBeVisible());
      await userEvent.unhover(tagTooltip.getByTestId(TEST_IDS.questionTooltipTrigger));
      await waitFor(() => expect(page.queryByTestId(TEST_IDS.tagTip)).toBeNull());
    });

    await step('click: основная и дополнительная кнопки вызывают свои обработчики', async () => {
      await userEvent.click(canvas.getByTestId(TEST_IDS.buttonPrimary));
      await expect(args.onPrimaryClick).toHaveBeenCalledTimes(1);
      await userEvent.click(canvas.getByTestId(TEST_IDS.buttonSecondary));
      await expect(args.onSecondaryClick).toHaveBeenCalledTimes(1);
    });

    await step(
      'keyboard: Tab проходит «?» тега, кнопки и «Реклама», Enter нажимает кнопку, фокус на «?» и «Реклама» открывает подсказки',
      async () => {
        (canvasElement.ownerDocument.activeElement as HTMLElement | null)?.blur();

        await userEvent.tab();
        const tagTooltip = within(canvas.getByTestId(TEST_IDS.tagTooltip));
        const trigger = tagTooltip.getByTestId(TEST_IDS.questionTooltipTrigger);
        await expect(trigger).toHaveFocus();
        await waitFor(() => expect(page.getByTestId(TEST_IDS.tagTip)).toBeVisible());
        await expect(trigger).toHaveAccessibleDescription(
          'Предложение для организаций и индивидуальных предпринимателей',
        );

        await userEvent.tab();
        await expect(canvas.getByTestId(TEST_IDS.buttonPrimary)).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        await expect(args.onPrimaryClick).toHaveBeenCalledTimes(2);

        await userEvent.tab();
        await expect(canvas.getByTestId(TEST_IDS.buttonSecondary)).toHaveFocus();

        await userEvent.tab();
        await expect(canvas.getByTestId(TEST_IDS.erid)).toHaveFocus();
        await waitFor(() => expect(page.getByTestId(TEST_IDS.eridTip)).toBeVisible());
      },
    );
  },
};
