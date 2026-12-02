import { LAYOUT_TYPE } from '@ds/adaptive';
import { CTA_ACCENT_CARD_LAYOUT_PRESETS, CTA_ACCENT_CARD_SIZE, CtaAccentCard } from '@ds/site-cta-accent-card';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoPage, DemoPanel, LayoutScope } from '#storybook/components';

import { CARD_PROPS } from '../fixtures';
import styles from '../styles.module.scss';
import { TEST_IDS } from '../testIds';

const LAYOUTS = Object.values(LAYOUT_TYPE);

const meta: Meta<typeof CtaAccentCard> = {
  title: 'Site/CtaAccentCard/Tests/Interaction',
  component: CtaAccentCard,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { ...CARD_PROPS, onClick: fn() },
};

export default meta;
type Story = StoryObj<typeof CtaAccentCard>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: args => (
    <DemoPage>
      <DemoPanel>
        <div className={styles.adaptive}>
          <CtaAccentCard {...args} />
          <CtaAccentCard {...args} disabled href='#disabled-promo' data-test-id={TEST_IDS.disabledLink} />
          {LAYOUTS.map(layoutType => (
            <LayoutScope key={layoutType} layoutType={layoutType}>
              <CtaAccentCard
                {...args}
                size={CTA_ACCENT_CARD_SIZE.Xl}
                data-test-id={`${TEST_IDS.adaptive}-${layoutType}`}
              />
            </LayoutScope>
          ))}
          <LayoutScope layoutType={LAYOUT_TYPE.Mobile}>
            <CtaAccentCard
              {...args}
              size={CTA_ACCENT_CARD_SIZE.Xl}
              layoutPresets={{ mobile: { size: CTA_ACCENT_CARD_SIZE.Xs } }}
              data-test-id={TEST_IDS.override}
            />
          </LayoutScope>
        </div>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId(TEST_IDS.root);

    await step('disabled link prevents navigation and callbacks', async () => {
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      await expect(canvas.getByTestId(TEST_IDS.disabledLink).dispatchEvent(event)).toBe(false);
      await expect(args.onClick).not.toHaveBeenCalled();
    });

    await step('click and keyboard activate the card', async () => {
      await userEvent.click(card);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
      card.focus();
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard(' ');
      await expect(args.onClick).toHaveBeenCalledTimes(3);
    });

    await step('layout presets override the desktop size', async () => {
      for (const layoutType of LAYOUTS) {
        const expectedSize = CTA_ACCENT_CARD_LAYOUT_PRESETS[layoutType]?.size ?? CTA_ACCENT_CARD_SIZE.Xl;
        await expect(canvas.getByTestId(`${TEST_IDS.adaptive}-${layoutType}`)).toHaveAttribute(
          'data-size',
          expectedSize,
        );
      }
      await expect(canvas.getByTestId(TEST_IDS.override)).toHaveAttribute('data-size', CTA_ACCENT_CARD_SIZE.Xs);
    });
  },
};
