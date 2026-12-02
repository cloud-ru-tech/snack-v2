import { AdaptiveProvider, LAYOUT_TYPE } from '@ds/adaptive';
import { NavBar } from '@ds/site-navbar';
import { BRAND, ChildThemeProvider, COLOR_SCHEME, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { StoryTable } from '#storybook/components';

import { SECTIONS, withIcons } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof NavBar> = {
  title: 'Site/NavBar',
  component: NavBar,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof NavBar>;

const variants = [
  { layoutType: LAYOUT_TYPE.Desktop, platform: PLATFORM.WebDesktop, activeId: 'overview' },
  { layoutType: LAYOUT_TYPE.Tablet, platform: PLATFORM.WebMobile, activeId: 'overview' },
  { layoutType: LAYOUT_TYPE.Mobile, platform: PLATFORM.WebMobile, activeId: 'overview' },
  { layoutType: LAYOUT_TYPE.Desktop, platform: PLATFORM.WebDesktop, activeId: 'updates' },
];
const items = withIcons([
  ...SECTIONS,
  { id: 'docs', label: 'Документация' },
  { id: 'support', label: 'Техническая поддержка' },
  { id: 'updates', label: 'Обновления', disabled: true },
]);

export const VisualMatrix: Story = {
  tags: ['test', 'dev'],
  render: () => (
    <StoryTable
      className={styles.matrix}
      firstColumnHeader='Устройство и тема'
      columnHeaders={['Навигация']}
      cellAlign='start'
      rows={variants.flatMap(({ layoutType, platform, activeId }) =>
        [COLOR_SCHEME.Light, COLOR_SCHEME.Dark].map(colorScheme => ({
          variantLabel: `${layoutType} · ${colorScheme}${activeId === 'updates' ? ' · выбран недоступный пункт' : ''}`,
          cells: [
            <AdaptiveProvider key={layoutType} layoutType={layoutType}>
              <ChildThemeProvider
                value={{ brand: BRAND.SiteGreen, colorScheme, platform, density: DENSITY.Compact }}
                className={styles[layoutType]}
              >
                <div className={styles.surface}>
                  <NavBar items={items} activeId={activeId} />
                </div>
              </ChildThemeProvider>
            </AdaptiveProvider>,
          ],
        })),
      )}
    />
  ),
};
