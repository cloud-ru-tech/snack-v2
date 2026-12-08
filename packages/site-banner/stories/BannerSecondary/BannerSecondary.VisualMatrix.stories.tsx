import { LAYOUT_TYPE } from '@ds/adaptive';
import { BANNER_TYPE, BannerSecondary, BannerSecondaryProps } from '@ds/site-banner';
import { Meta, StoryObj } from '@storybook/react';

import { StoryTable } from '#storybook/components';

import { DESCRIPTION, ERID, PRIMARY_BUTTON, SAMPLE_IMAGE, SECONDARY_BUTTON, TITLE } from '../fixtures';
import { LayoutAndAppearance, LayoutCell } from '../matrix';
import styles from '../styles.module.scss';

const meta: Meta<typeof BannerSecondary> = {
  title: 'Site/Banner/BannerSecondary',
  component: BannerSecondary,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof BannerSecondary>;

const FULL: BannerSecondaryProps = {
  title: TITLE,
  description: DESCRIPTION,
  img: SAMPLE_IMAGE,
  buttons: [PRIMARY_BUTTON, SECONDARY_BUTTON],
  erid: ERID,
};

// Необязательные слоты (Figma showButtonSecondary / showTagAd / showMedia).
const COMPOSITIONS: { label: string; props: BannerSecondaryProps }[] = [
  { label: 'без медиа', props: { ...FULL, img: undefined } },
  { label: 'одна кнопка, без «Реклама»', props: { ...FULL, erid: undefined, buttons: [PRIMARY_BUTTON] } },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className={styles.matrix}>
      <LayoutAndAppearance
        type={BANNER_TYPE.Secondary}
        renderBanner={appearance => <BannerSecondary {...FULL} appearance={appearance} />}
      />
      <StoryTable
        cellAlign='start'
        sectionTitle='Composition, layoutType=desktop'
        firstColumnHeader='composition'
        columnHeaders={[LAYOUT_TYPE.Desktop]}
        rows={COMPOSITIONS.map(({ label, props }) => ({
          variantLabel: label,
          cells: [
            <LayoutCell key={label} type={BANNER_TYPE.Secondary} layoutType={LAYOUT_TYPE.Desktop}>
              <BannerSecondary {...props} />
            </LayoutCell>,
          ],
        }))}
      />
    </div>
  ),
};
