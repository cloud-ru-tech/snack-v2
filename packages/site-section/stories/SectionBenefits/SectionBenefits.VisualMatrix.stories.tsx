import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { APPEARANCE } from '@ds/site-card-feature';
import { CONTAINER, SectionBenefits } from '@ds/site-section';
import { ChildThemeProvider, COLOR_SCHEME, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope, StoryTable } from '#storybook/components';

import { CARD_VARIANTS, DESCRIPTION, TABS, TITLE, withStoryIcons } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof SectionBenefits> = {
  title: 'Site/Section/SectionBenefits',
  component: SectionBenefits,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof SectionBenefits>;

const NARROW_CARDS = CARD_VARIANTS.map((card, index) => {
  if (!card.tag) return card;
  return {
    ...card,
    tag: { ...card.tag, label: index === 0 ? 'Бесплатно до 31 декабря' : 'Доступно по предварительной регистрации' },
  };
});

const LAYOUTS: { layoutType: LayoutType; className: string; width?: number }[] = [
  { layoutType: LAYOUT_TYPE.Desktop, className: styles.desktop },
  { layoutType: LAYOUT_TYPE.DesktopSmall, className: styles.desktopSmall },
  { layoutType: LAYOUT_TYPE.Tablet, className: styles.tablet },
  { layoutType: LAYOUT_TYPE.Mobile, className: styles.mobile },
  { layoutType: LAYOUT_TYPE.Mobile, className: styles.mobile, width: 360 },
  { layoutType: LAYOUT_TYPE.Mobile, className: styles.mobileWide, width: 767 },
];

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <StoryTable
      className={styles.matrix}
      cellAlign='start'
      sectionTitle='SectionBenefits — оформление и раскладка'
      firstColumnHeader='layout'
      columnHeaders={['plain · light', 'filled · dark']}
      rows={LAYOUTS.map(({ layoutType, className, width }) => ({
        variantLabel: width ? `mobile · ${width} px · 2 колонки` : layoutType,
        cells: [COLOR_SCHEME.Light, COLOR_SCHEME.Dark].map(colorScheme => (
          <LayoutScope key={colorScheme} layoutType={layoutType}>
            <ChildThemeProvider
              value={{
                colorScheme,
                density: layoutType === LAYOUT_TYPE.Tablet ? DENSITY.Compact : DENSITY.Comfort,
                platform:
                  layoutType === LAYOUT_TYPE.Mobile || layoutType === LAYOUT_TYPE.Tablet
                    ? PLATFORM.WebMobile
                    : PLATFORM.WebDesktop,
              }}
            >
              <div className={className}>
                <SectionBenefits
                  container={CONTAINER.New}
                  title={TITLE}
                  description={DESCRIPTION}
                  items={withStoryIcons(width ? NARROW_CARDS : CARD_VARIANTS, true)}
                  layoutPresets={width ? { mobile: { columns: 2 } } : undefined}
                  appearance={colorScheme === COLOR_SCHEME.Light ? APPEARANCE.Plain : APPEARANCE.Filled}
                  tabBarItems={TABS}
                />
              </div>
            </ChildThemeProvider>
          </LayoutScope>
        )),
      }))}
    />
  ),
};
