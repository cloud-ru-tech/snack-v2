import { CTA_ACCENT_CARD_SIZE, CtaAccentCard } from '@ds/site-cta-accent-card';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { StoryTable } from '#storybook/components';

import { CARD_PROPS } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof CtaAccentCard> = {
  title: 'Site/CtaAccentCard',
  component: CtaAccentCard,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { controls: { disable: true } },
  args: { ...CARD_PROPS, href: '#promo' },
};

export default meta;
type Story = StoryObj<typeof CtaAccentCard>;

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: args => (
    <StoryTable
      cellAlign='start'
      firstColumnHeader='Size'
      columnHeaders={['Светлая тема', 'Тёмная тема', 'Недоступна']}
      rows={Object.values(CTA_ACCENT_CARD_SIZE).map(size => ({
        variantLabel: size,
        cells: [
          { colorScheme: COLOR_SCHEME.Light, disabled: false },
          { colorScheme: COLOR_SCHEME.Dark, disabled: false },
          { colorScheme: COLOR_SCHEME.Light, disabled: true },
        ].map(({ colorScheme, disabled }) => (
          <ChildThemeProvider key={`${colorScheme}-${disabled}`} value={{ colorScheme }}>
            <div className={styles.preview} data-size={size}>
              <CtaAccentCard {...args} size={size} disabled={disabled} />
            </div>
          </ChildThemeProvider>
        )),
      }))}
    />
  ),
};
