import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { APPEARANCE, CardFeature, CardFeatureProps, LEADING } from '@ds/site-card-feature';
import { ChildThemeProvider, COLOR_SCHEME, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { LayoutScope, StoryTable } from '#storybook/components';

import { CARD_PROPS, EXAMPLE_NUMBER, TAGS } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof CardFeature> = {
  title: 'Site/CardFeature',
  component: CardFeature,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { controls: { disable: true } },
  args: CARD_PROPS,
};

export default meta;
type Story = StoryObj<typeof CardFeature>;

const LAYOUTS = [LAYOUT_TYPE.Desktop, LAYOUT_TYPE.Tablet, LAYOUT_TYPE.Mobile];
const APPEARANCES = Object.values(APPEARANCE);
const LEADINGS = Object.values(LEADING);

function getPreviewProps(args: CardFeatureProps, leading: NonNullable<CardFeatureProps['leading']>): CardFeatureProps {
  const { icon, showIcon, ...base } = args;

  if (leading === LEADING.Number) {
    return { ...base, leading, number: EXAMPLE_NUMBER };
  }

  if (leading === LEADING.None) {
    return { ...base, leading, number: undefined };
  }

  return { ...base, leading, icon, showIcon, number: undefined };
}

function CardPreview({ layoutType, ...args }: CardFeatureProps & { layoutType: LayoutType }) {
  return (
    <LayoutScope layoutType={layoutType}>
      <ChildThemeProvider
        value={{ platform: layoutType === LAYOUT_TYPE.Desktop ? PLATFORM.WebDesktop : PLATFORM.WebMobile }}
      >
        <div className={styles.preview} data-layout-type={layoutType}>
          <CardFeature {...args} />
        </div>
      </ChildThemeProvider>
    </LayoutScope>
  );
}

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: args => (
    <div className={styles.matrix}>
      <StoryTable
        cellAlign='start'
        firstColumnHeader='Layout / appearance'
        columnHeaders={LEADINGS}
        rows={LAYOUTS.flatMap(layoutType =>
          APPEARANCES.map(appearance => ({
            variantLabel: `${layoutType} / ${appearance}`,
            cells: LEADINGS.map(leading => (
              <CardPreview
                key={leading}
                {...getPreviewProps({ ...args, appearance }, leading)}
                layoutType={layoutType}
              />
            )),
          })),
        )}
      />
      <StoryTable
        sectionTitle='Tags without a leading element'
        columnHeaders={LAYOUTS}
        rows={[
          {
            variantLabel: 'filled / none',
            cells: LAYOUTS.map(layoutType => (
              <CardPreview
                key={layoutType}
                {...getPreviewProps({ ...args, appearance: APPEARANCE.Filled, tags: TAGS }, LEADING.None)}
                layoutType={layoutType}
              />
            )),
          },
        ]}
      />
      <StoryTable
        sectionTitle='Заголовок и тег в узкой карточке'
        columnHeaders={Object.values(COLOR_SCHEME)}
        rows={[
          {
            variantLabel: '281 px',
            cells: Object.values(COLOR_SCHEME).map(colorScheme => (
              <ChildThemeProvider key={colorScheme} value={{ colorScheme }}>
                <div style={{ width: 281 }}>
                  <CardFeature
                    title='Управление сервисами Cloud.ru'
                    leading={LEADING.None}
                    tags={[{ label: 'Партнерское решение' }]}
                  />
                </div>
              </ChildThemeProvider>
            )),
          },
        ]}
      />
      <StoryTable
        cellAlign='start'
        firstColumnHeader='Content / state'
        columnHeaders={APPEARANCES}
        rows={[
          { label: 'without description', props: { description: undefined } },
          { label: 'two tags', props: { tags: TAGS } },
          { label: 'disabled', props: { disabled: true } },
        ].map(({ label, props }) => ({
          variantLabel: label,
          cells: APPEARANCES.map(appearance => (
            <CardPreview
              key={appearance}
              {...args}
              {...props}
              appearance={appearance}
              layoutType={LAYOUT_TYPE.Desktop}
            />
          )),
        }))}
      />
    </div>
  ),
};
