import { LAYOUT_TYPE } from '@ds/adaptive';
import { BACKGROUND_PREDEFINED_FILL, BackgroundPredefinedFill } from '@ds/materials';
import { BANNER_TYPE, BannerPrimary, BannerPrimaryProps } from '@ds/site-banner';
import { Meta, StoryObj } from '@storybook/react';

import { StoryTable } from '#storybook/components';

import { DESCRIPTION, ERID, PRIMARY_BUTTON, SAMPLE_IMAGE, SECONDARY_BUTTON, TAGS, TITLE } from '../fixtures';
import { LayoutAndAppearance, LayoutCell } from '../matrix';
import styles from '../styles.module.scss';

const meta: Meta<typeof BannerPrimary> = {
  title: 'Site/Banner/BannerPrimary',
  component: BannerPrimary,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof BannerPrimary>;

const FULL: BannerPrimaryProps = {
  title: TITLE,
  description: DESCRIPTION,
  img: SAMPLE_IMAGE,
  tags: TAGS,
  buttons: [PRIMARY_BUTTON, SECONDARY_BUTTON],
  erid: ERID,
};

// Ключевая выборка подложек `decor` помимо дефолтной (она уже в секции layoutType): нейтральный уровень и цветные.
const FILLS: BackgroundPredefinedFill[] = [
  BACKGROUND_PREDEFINED_FILL.NeutralBackground1Level,
  BACKGROUND_PREDEFINED_FILL.BlueBackground,
  BACKGROUND_PREDEFINED_FILL.VioletBackground,
];

// Необязательные слоты (Figma showTags / showButtonSecondary / showTagAd / showMedia).
const COMPOSITIONS: { label: string; props: BannerPrimaryProps }[] = [
  { label: 'без медиа', props: { ...FULL, img: undefined } },
  {
    label: 'одна кнопка, без тегов и «Реклама»',
    props: { ...FULL, tags: undefined, erid: undefined, buttons: [PRIMARY_BUTTON] },
  },
  { label: 'только заголовок', props: { title: TITLE } },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className={styles.matrix}>
      <LayoutAndAppearance
        type={BANNER_TYPE.Primary}
        renderBanner={appearance => <BannerPrimary {...FULL} appearance={appearance} />}
      />
      <StoryTable
        cellAlign='start'
        sectionTitle='Background (appearance=decor), layoutType=desktop'
        firstColumnHeader='background'
        columnHeaders={[LAYOUT_TYPE.Desktop]}
        rows={FILLS.map(fill => ({
          variantLabel: fill,
          cells: [
            <LayoutCell key={fill} type={BANNER_TYPE.Primary} layoutType={LAYOUT_TYPE.Desktop}>
              <BannerPrimary {...FULL} background={fill} />
            </LayoutCell>,
          ],
        }))}
      />
      <StoryTable
        cellAlign='start'
        sectionTitle='Composition, layoutType=desktop'
        firstColumnHeader='composition'
        columnHeaders={[LAYOUT_TYPE.Desktop]}
        rows={COMPOSITIONS.map(({ label, props }) => ({
          variantLabel: label,
          cells: [
            <LayoutCell key={label} type={BANNER_TYPE.Primary} layoutType={LAYOUT_TYPE.Desktop}>
              <BannerPrimary {...props} />
            </LayoutCell>,
          ],
        }))}
      />
    </div>
  ),
};
