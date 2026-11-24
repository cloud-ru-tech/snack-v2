import { AdaptiveProvider, LayoutType } from '@ds/adaptive';
import { SectionCardsBenefitsPromo } from '@ds/site-section';
import { ChildThemeProvider, COLOR_SCHEME, DENSITY, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { ITEMS, resolveItems } from './fixtures';
import styles from './styles.module.scss';

const LAYOUTS: { layoutType: LayoutType; width: number }[] = [
  { layoutType: 'desktop', width: 1440 },
  { layoutType: 'desktopSmall', width: 1024 },
  { layoutType: 'tablet', width: 768 },
  { layoutType: 'mobile', width: 360 },
];

const MATRIX_ITEMS = resolveItems(ITEMS);

const meta: Meta<typeof SectionCardsBenefitsPromo> = {
  title: 'Site/Section/SectionCardsBenefitsPromo',
  component: SectionCardsBenefitsPromo,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof SectionCardsBenefitsPromo>;

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <div className={styles.matrix}>
      {[COLOR_SCHEME.Light, COLOR_SCHEME.Dark].flatMap(colorScheme =>
        LAYOUTS.map(({ layoutType, width }) => (
          <div key={`${colorScheme}-${layoutType}`} style={{ width }}>
            <AdaptiveProvider layoutType={layoutType}>
              <ChildThemeProvider
                value={{
                  colorScheme,
                  density: layoutType === 'tablet' ? DENSITY.Compact : DENSITY.Comfort,
                  platform:
                    layoutType === 'mobile' || layoutType === 'tablet' ? PLATFORM.WebMobile : PLATFORM.WebDesktop,
                }}
              >
                <SectionCardsBenefitsPromo title='Заголовок' items={MATRIX_ITEMS} moreButton={{ href: '#more' }} />
              </ChildThemeProvider>
            </AdaptiveProvider>
          </div>
        )),
      )}
      {LAYOUTS.filter(({ layoutType }) => layoutType !== 'desktopSmall').map(({ layoutType, width }) => (
        <div key={`variants-${layoutType}`} style={{ width }}>
          <AdaptiveProvider layoutType={layoutType}>
            <ChildThemeProvider
              value={{
                colorScheme: COLOR_SCHEME.Light,
                density: layoutType === 'tablet' ? DENSITY.Compact : DENSITY.Comfort,
                platform: layoutType === 'desktop' ? PLATFORM.WebDesktop : PLATFORM.WebMobile,
              }}
            >
              <SectionCardsBenefitsPromo
                title='Варианты карточек'
                description='Состояния и длинный текст'
                items={[
                  { ...MATRIX_ITEMS[0], title: 'Недоступное преимущество', disabled: true },
                  {
                    ...MATRIX_ITEMS[1],
                    title: 'Карточка со ссылкой',
                    link: '#benefit',
                    description: 'Описание с <mark>акцентом</mark> и <a href="#docs">документацией</a>.',
                  },
                  {
                    ...MATRIX_ITEMS[2],
                    title: 'ДлинноеНазваниеПреимуществаБезПробеловДляПроверкиПереноса',
                    description: 'Подробное описание с дополнительными условиями использования облачных сервисов.',
                  },
                ]}
              />
            </ChildThemeProvider>
          </AdaptiveProvider>
        </div>
      ))}
    </div>
  ),
};
