import { AdaptiveProvider, LayoutType } from '@ds/adaptive';
import { HeroMain } from '@ds/site-hero';
import { ChildThemeProvider, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { BACKGROUND, getDemoPromos, SUBTITLE, TITLE } from '../../demos/HeroMain/fixtures';
import styles from './styles.module.scss';

const LAYOUTS: { layoutType: LayoutType; width: number }[] = [
  { layoutType: 'desktop', width: 1440 },
  { layoutType: 'desktopSmall', width: 1024 },
  { layoutType: 'tablet', width: 768 },
  { layoutType: 'mobile', width: 360 },
];

const meta: Meta<typeof HeroMain> = {
  title: 'Site/Hero/HeroMain',
  component: HeroMain,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof HeroMain>;

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <div className={styles.matrix}>
      {LAYOUTS.map(({ layoutType, width }) => (
        <div key={layoutType} style={{ width }}>
          <AdaptiveProvider layoutType={layoutType}>
            <ChildThemeProvider
              value={{
                density: layoutType === 'tablet' ? DENSITY.Compact : DENSITY.Comfort,
                platform: layoutType === 'mobile' || layoutType === 'tablet' ? PLATFORM.WebMobile : PLATFORM.WebDesktop,
              }}
            >
              <HeroMain
                title={TITLE}
                subtitle={SUBTITLE}
                backgroundImage={BACKGROUND}
                promos={getDemoPromos(layoutType)}
                autoSwipe={0}
              />
            </ChildThemeProvider>
          </AdaptiveProvider>
        </div>
      ))}
    </div>
  ),
};
