import { AdaptiveProvider, LayoutType } from '@ds/adaptive';
import { ChildThemeProvider, COLOR_SCHEME, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';
import { expect, waitFor, within } from 'storybook/test';

import { BENEFITS_PROMO_TEST_IDS as TEST_IDS } from '../../../../src/components/SectionCardsBenefitsPromo/constants';
import { BenefitsCardPromoDecor } from '../../../../src/components/SectionCardsBenefitsPromo/helperComponents';
import { ICONS } from '../../fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof BenefitsCardPromoDecor> = {
  title: 'Site/Section/SectionCardsBenefitsPromo/Tests/Card',
  component: BenefitsCardPromoDecor,
  tags: ['!dev', '!autodocs', 'test'],
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  render: args => (
    <div style={{ width: 447 }}>
      <ChildThemeProvider value={{}} className={styles.preview}>
        <BenefitsCardPromoDecor {...args} />
      </ChildThemeProvider>
    </div>
  ),
  args: {
    icon: 'SquareDiagramSVG',
    title: 'Заголовок',
    titleTag: 'h3',
    description: 'Описание преимущества для примера длины строки',
    link: '#benefit',
  },
  argTypes: { icon: { control: 'select', options: Object.keys(ICONS), mapping: ICONS } },
};

export default meta;
type Story = StoryObj<typeof BenefitsCardPromoDecor>;

const CARD_WIDTH_BY_LAYOUT = { desktop: 447, desktopSmall: 304, tablet: 239, mobile: 328 };

function stateStory(layoutType: LayoutType, state: 'default' | 'focus'): Story {
  return {
    tags: ['!dev', 'test'],
    render: args => (
      <div style={{ width: CARD_WIDTH_BY_LAYOUT[layoutType] }}>
        <AdaptiveProvider layoutType={layoutType}>
          <ChildThemeProvider
            className={styles.preview}
            value={{
              colorScheme: COLOR_SCHEME.Dark,
              platform: layoutType === 'desktop' ? PLATFORM.WebDesktop : PLATFORM.WebMobile,
            }}
          >
            <BenefitsCardPromoDecor {...args} />
          </ChildThemeProvider>
        </AdaptiveProvider>
      </div>
    ),
    play: async ({ canvasElement }) => {
      const canvas = within(canvasElement);
      const card = canvas.getByTestId(TEST_IDS.card);

      if (state === 'focus') {
        within(card).getByRole('link').focus();
        await waitFor(() => expect(getComputedStyle(canvas.getByTestId(TEST_IDS.background)).opacity).toBe('1'));
        await expect(canvas.getByTestId(TEST_IDS.description)).toBeVisible();
      } else if (layoutType !== 'desktop') {
        await expect(canvas.getByTestId(TEST_IDS.description)).toBeVisible();
      }
    },
  };
}

export const Desktop: Story = stateStory('desktop', 'default');
export const DesktopFocused: Story = stateStory('desktop', 'focus');
export const Tablet: Story = stateStory('tablet', 'default');
export const TabletFocused: Story = stateStory('tablet', 'focus');
export const Mobile: Story = stateStory('mobile', 'default');
export const MobileFocused: Story = stateStory('mobile', 'focus');

export const Playground: Story = { tags: ['!dev', 'test'] };
export const Disabled: Story = {
  tags: ['!dev', 'test'],
  args: { disabled: true, description: 'Подробнее в <a href="#help">документации</a>' },
};
export const Layouts: Story = {
  tags: ['!dev', 'test'],
  render: args => (
    <div className={styles.layouts}>
      {(
        [
          { layoutType: 'desktop', width: 447 },
          { layoutType: 'tablet', width: 239 },
          { layoutType: 'mobile', width: 328 },
        ] as { layoutType: LayoutType; width: number }[]
      ).map(({ layoutType, width }) => (
        <div key={layoutType} style={{ width }}>
          <AdaptiveProvider layoutType={layoutType}>
            <ChildThemeProvider
              className={styles.preview}
              value={{
                colorScheme: COLOR_SCHEME.Dark,
                platform: layoutType === 'desktop' ? PLATFORM.WebDesktop : PLATFORM.WebMobile,
              }}
            >
              <BenefitsCardPromoDecor {...args} />
              <BenefitsCardPromoDecor {...args} disabled />
            </ChildThemeProvider>
          </AdaptiveProvider>
        </div>
      ))}
    </div>
  ),
};
