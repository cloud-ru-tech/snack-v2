import { PlaceholderSVG } from '@ds/icons/interface/system';
import { CardNavigation, CardServiceLight, VISIBILITY_STRATEGY } from '@ds/uikit-product-card-predefined';
import { preventEventDefault } from '@ds/utils';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fireEvent, fn, userEvent, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { TEST_IDS } from '../../testIds';

const meta: Meta<typeof CardServiceLight> = {
  title: 'Uikit Product/CardPredefined/CardServiceLight/Tests/Interaction',
  component: CardServiceLight,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    title: 'Мой сервис',
    icon: <PlaceholderSVG size={24} />,
    actionsVisibility: VISIBILITY_STRATEGY.always,
    favorite: {
      enabled: true,
    },
    'data-test-id': 'card-service-light',
  },
};

export default meta;
type Story = StoryObj<typeof CardServiceLight>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: args => (
    <DemoPage>
      <DemoPanel>
        <DemoTitle>InteractionTest</DemoTitle>
        <DemoHint>ArrowRight/ArrowLeft переключают фокус между карточкой и кнопкой «Избранное».</DemoHint>
        <DemoActions align='center'>
          <CardServiceLight {...args} />
        </DemoActions>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId('card-service-light');
    // Фокус уходит на нативный `<input>` внутри Favorite (favoriteRef → inputRef),
    // а не на его корневой `<span>` — адресуем именно input.
    const favorite = canvas.getByTestId('card-service-light__favorite');

    await step('keyboard: ArrowRight на карточке → фокус переходит на Favorite', async () => {
      card.focus();
      await userEvent.keyboard('{ArrowRight}');
      await expect(favorite).toHaveFocus();
    });

    await step('keyboard: ArrowLeft на Favorite → фокус возвращается на карточку', async () => {
      await userEvent.keyboard('{ArrowLeft}');
      await expect(card).toHaveFocus();
    });
  },
};

export const DisabledLinks: Story = {
  tags: ['test', 'dev'],
  play: async ({ mount, step }) => {
    for (const [Component, testId] of [
      [CardServiceLight, TEST_IDS.cardServiceLight],
      [CardNavigation, TEST_IDS.cardNavigation],
    ] as const) {
      await step(testId, async () => {
        const onClick = fn(preventEventDefault);
        const onClickCapture = fn();
        const props = { title: 'Сервис', href: '#service', onClick, onClickCapture, 'data-test-id': testId };
        const canvas = await mount(<Component as='a' {...props} disabled />);
        const link = canvas.getByTestId(testId);
        await expect(link).toHaveRole('link');
        await expect(link).toHaveAttribute('aria-disabled', 'true');
        await expect(link).toHaveAttribute('tabindex', '-1');
        await expect(link).not.toHaveAttribute('href');
        await expect(fireEvent.click(link)).toBe(false);
        link.focus();
        await userEvent.keyboard('{Enter}');
        await expect(onClick).not.toHaveBeenCalled();
        await expect(onClickCapture).not.toHaveBeenCalled();

        const enabledCanvas = await mount(<Component as='a' {...props} />);
        const enabledLink = enabledCanvas.getByTestId(testId);
        await expect(enabledLink).toHaveAttribute('href', props.href);
        await expect(enabledLink).not.toHaveAttribute('aria-disabled');
        await userEvent.click(enabledLink);
        await userEvent.keyboard('{Enter}');
        await expect(onClick).toHaveBeenCalledTimes(2);
        await expect(onClickCapture).toHaveBeenCalledTimes(2);
      });
    }
  },
};
