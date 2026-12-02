import { LAYOUT_TYPE } from '@ds/adaptive';
import { SectionCatalogBlock } from '@ds/site-section';
import { ChildThemeProvider, COLOR_SCHEME, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope } from '#storybook/components';

import { CATEGORIES, DESCRIPTION, FOOTER, LIST, TITLE } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof SectionCatalogBlock> = {
  title: 'Site/SectionCatalogBlock',
  component: SectionCatalogBlock,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof SectionCatalogBlock>;

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <div className={styles.matrix}>
      {[
        { layoutType: LAYOUT_TYPE.Desktop, width: 1440 },
        { layoutType: LAYOUT_TYPE.DesktopSmall, width: 1024 },
        { layoutType: LAYOUT_TYPE.Tablet, width: 768 },
        { layoutType: LAYOUT_TYPE.Tablet, width: 768, colorScheme: COLOR_SCHEME.Dark, density: DENSITY.Compact },
        { layoutType: LAYOUT_TYPE.Mobile, width: 320 },
      ].map(({ layoutType, width, colorScheme = COLOR_SCHEME.Light, density = DENSITY.Comfort }) => (
        <LayoutScope key={`${layoutType}-${colorScheme}`} layoutType={layoutType}>
          <ChildThemeProvider
            value={{
              colorScheme,
              density,
              platform:
                layoutType === LAYOUT_TYPE.Tablet || layoutType === LAYOUT_TYPE.Mobile
                  ? PLATFORM.WebMobile
                  : PLATFORM.WebDesktop,
            }}
          >
            <div style={{ width }}>
              <SectionCatalogBlock
                container='new'
                title={TITLE}
                description={DESCRIPTION}
                categories={CATEGORIES}
                selectedCategory={
                  layoutType === LAYOUT_TYPE.Mobile
                    ? {
                        ...CATEGORIES[0],
                        list: [
                          LIST[0],
                          { ...LIST[1], title: 'Подробное описание сервисов', moreButton: undefined },
                          LIST[2],
                        ],
                      }
                    : CATEGORIES[0]
                }
                footer={FOOTER}
              />
            </div>
          </ChildThemeProvider>
        </LayoutScope>
      ))}
    </div>
  ),
};
