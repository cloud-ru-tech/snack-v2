import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { CONTAINER, SECTION_COLORS, SectionLeading, SectionLeadingProps } from '@ds/site-section';
import { ChildThemeProvider, COLOR_SCHEME, ColorScheme, DENSITY, Density, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope, StoryTable } from '#storybook/components';

import { AWARDS_LINK, ITEMS } from './fixtures';
import styles from './styles.module.scss';
import { TEST_IDS } from './testIds';

const LAYOUTS: { layoutType: LayoutType; density: Density }[] = [
  { layoutType: LAYOUT_TYPE.Desktop, density: DENSITY.Comfort },
  { layoutType: LAYOUT_TYPE.DesktopSmall, density: DENSITY.Comfort },
  { layoutType: LAYOUT_TYPE.Tablet, density: DENSITY.Compact },
  { layoutType: LAYOUT_TYPE.Mobile, density: DENSITY.Comfort },
];

const VARIANTS: Partial<SectionLeadingProps>[] = [
  { backgroundColor: SECTION_COLORS.NeutralBackground1Level },
  { backgroundColor: SECTION_COLORS.GraphiteAccentDefault },
  { description: 'Решения для бизнеса с <strong>безопасной HTML-разметкой</strong>.' },
  {
    title: 'ДостиженияКомпанииСОченьДлиннымНепрерывнымЗаголовком',
    items: ITEMS.map(item => ({
      ...item,
      label: 'Длинное название достижения в области облачных технологий для бизнеса',
      description: 'Подробное описание исследования, подтверждающего лидерство компании на рынке облачных сервисов.',
    })),
  },
  { container: CONTAINER.Old, moreButton: AWARDS_LINK },
];

type MatrixExampleProps = Partial<SectionLeadingProps> & {
  layoutType: LayoutType;
  density: Density;
  colorScheme?: ColorScheme;
};

function MatrixExample({ layoutType, density, colorScheme = COLOR_SCHEME.Light, ...props }: MatrixExampleProps) {
  return (
    <div className={styles[layoutType]}>
      <LayoutScope layoutType={layoutType}>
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
          <div data-test-id={TEST_IDS.matrixTheme}>
            <SectionLeading
              container={CONTAINER.New}
              backgroundColor={SECTION_COLORS.NeutralBackground}
              title='Заголовок'
              items={ITEMS}
              footerDescription='Сноска'
              {...props}
            />
          </div>
        </ChildThemeProvider>
      </LayoutScope>
    </div>
  );
}

const meta: Meta<typeof SectionLeading> = {
  title: 'Site/Section/SectionLeading',
  component: SectionLeading,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof SectionLeading>;

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className={styles.matrix}>
      <StoryTable
        firstColumnHeader='Тема / раскладка / плотность'
        columnHeaders={['Секция']}
        cellAlign='start'
        rows={[COLOR_SCHEME.Dark, COLOR_SCHEME.Light].flatMap(colorScheme =>
          LAYOUTS.map(layout => ({
            variantLabel: `${colorScheme} / ${layout.layoutType} / ${layout.density}`,
            cells: [
              <MatrixExample key={`${colorScheme}-${layout.layoutType}`} {...layout} colorScheme={colorScheme} />,
            ],
          })),
        )}
      />
      <StoryTable
        firstColumnHeader='Вариант / раскладка'
        columnHeaders={['Секция']}
        cellAlign='start'
        rows={VARIANTS.flatMap((variant, index) =>
          LAYOUTS.filter(
            ({ layoutType }) => layoutType === LAYOUT_TYPE.Desktop || layoutType === LAYOUT_TYPE.Mobile,
          ).map(layout => ({
            variantLabel: `${index + 1} / ${layout.layoutType}`,
            cells: [<MatrixExample key={`variant-${index}-${layout.layoutType}`} {...layout} {...variant} />],
          })),
        )}
      />
    </div>
  ),
};
