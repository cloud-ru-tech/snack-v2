import { ButtonFilledAi } from '@ds/site-button';
import { ChildThemeProvider } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';

import { StoryTable } from '#storybook/components';

import styles from './styles.module.scss';

const meta: Meta<typeof ButtonFilledAi> = {
  title: 'Site/Button/ButtonFilledAi',
  component: ButtonFilledAi,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
};
export default meta;
export const VisualMatrix: StoryObj<typeof ButtonFilledAi> = {
  tags: ['dev', 'test'],
  parameters: { controls: { disable: true } },
  render: () => (
    <StoryTable
      firstColumnHeader='Вариант'
      columnHeaders={['s', 'm', 'l']}
      rows={(['light', 'dark'] as const).flatMap(colorScheme =>
        (['gradient', 'neutral'] as const).map(appearance => ({
          variantLabel: `${colorScheme} / ${appearance}`,
          cells: (['s', 'm', 'l'] as const).map(size => (
            <ChildThemeProvider key={size} value={{ colorScheme }} className={styles.surface}>
              <ButtonFilledAi size={size} appearance={appearance} />
            </ChildThemeProvider>
          )),
        })),
      )}
    />
  ),
};
