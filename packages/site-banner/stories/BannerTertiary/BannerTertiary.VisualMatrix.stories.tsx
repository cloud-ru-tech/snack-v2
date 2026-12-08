import { LAYOUT_TYPE } from '@ds/adaptive';
import { BANNER_TYPE, BannerTertiary, BannerTertiaryProps } from '@ds/site-banner';
import { Meta, StoryObj } from '@storybook/react';

import { StoryTable } from '#storybook/components';

import { DESCRIPTION, ERID, PRIMARY_BUTTON, SAMPLE_IMAGE, TITLE } from '../fixtures';
import { LayoutAndAppearance, LayoutCell } from '../matrix';
import styles from '../styles.module.scss';

const meta: Meta<typeof BannerTertiary> = {
  title: 'Site/Banner/BannerTertiary',
  component: BannerTertiary,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof BannerTertiary>;

const FULL: BannerTertiaryProps = {
  title: TITLE,
  description: DESCRIPTION,
  img: SAMPLE_IMAGE,
  button: PRIMARY_BUTTON,
  erid: ERID,
};

// Необязательные слоты (Figma showTagAd / showMedia, кнопка).
const COMPOSITIONS: { label: string; props: BannerTertiaryProps }[] = [
  { label: 'без медиа', props: { ...FULL, img: undefined } },
  { label: 'без кнопки и «Реклама»', props: { ...FULL, button: undefined, erid: undefined } },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className={styles.matrix}>
      <LayoutAndAppearance
        type={BANNER_TYPE.Tertiary}
        renderBanner={appearance => <BannerTertiary {...FULL} appearance={appearance} />}
      />
      <StoryTable
        cellAlign='start'
        sectionTitle='Composition, layoutType=desktop'
        firstColumnHeader='composition'
        columnHeaders={[LAYOUT_TYPE.Desktop]}
        rows={COMPOSITIONS.map(({ label, props }) => ({
          variantLabel: label,
          cells: [
            <LayoutCell key={label} type={BANNER_TYPE.Tertiary} layoutType={LAYOUT_TYPE.Desktop}>
              <BannerTertiary {...props} />
            </LayoutCell>,
          ],
        }))}
      />
    </div>
  ),
};
