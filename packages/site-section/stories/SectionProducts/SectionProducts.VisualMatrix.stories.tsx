import { LAYOUT_TYPE } from '@ds/adaptive';
import { SectionProducts } from '@ds/site-section';
import { ChildThemeProvider, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope } from '#storybook/components';

import { CATEGORIES, DESCRIPTION, PROMO, TITLE } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof SectionProducts> = {
  title: 'Site/SectionProducts',
  component: SectionProducts,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof SectionProducts>;

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <div className={styles.matrix}>
      {[
        { layoutType: LAYOUT_TYPE.Desktop, width: 1440 },
        { layoutType: LAYOUT_TYPE.DesktopSmall, width: 1024 },
        { layoutType: LAYOUT_TYPE.Tablet, width: 768 },
        { layoutType: LAYOUT_TYPE.Mobile, width: 360 },
      ].map(({ layoutType, width }) => (
        <LayoutScope key={layoutType} layoutType={layoutType}>
          <ChildThemeProvider
            value={{
              platform:
                layoutType === LAYOUT_TYPE.Mobile || layoutType === LAYOUT_TYPE.Tablet
                  ? PLATFORM.WebMobile
                  : PLATFORM.WebDesktop,
            }}
          >
            <div style={{ width }}>
              <SectionProducts
                container='new'
                title={TITLE}
                description={DESCRIPTION}
                categories={CATEGORIES}
                promo={PROMO}
              />
            </div>
          </ChildThemeProvider>
        </LayoutScope>
      ))}
    </div>
  ),
};
