import { AiPager } from '@ds/ai-pager';
import { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';

import { StoryTable } from '#storybook/components';

import styles from './styles.module.scss';

const meta: Meta<typeof AiPager> = {
  title: 'Ai/AiPager',
  component: AiPager,
  parameters: { layout: 'padded', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof AiPager>;

const boundaries = [
  { key: 'first', currentItem: 1, itemsCount: 15 },
  { key: 'middle', currentItem: 3, itemsCount: 15 },
  { key: 'last', currentItem: 15, itemsCount: 15 },
  { key: 'single', currentItem: 1, itemsCount: 1 },
];
const disabledStates = [
  { key: 'previous disabled', previousAction: { disabled: true } },
  { key: 'next disabled', nextAction: { disabled: true } },
  { key: 'both disabled', previousAction: { disabled: true }, nextAction: { disabled: true } },
];
const separators = ['из', '/'];

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <div className={styles.matrix}>
      <StoryTable
        sectionTitle='Boundaries'
        firstColumnHeader='Position'
        columnHeaders={['currentItem / itemsCount']}
        rows={boundaries.map(({ key, ...props }) => ({
          variantLabel: key,
          cells: [<AiPager key={key} {...props} separator='из' onChange={fn()} />],
        }))}
      />
      <StoryTable
        sectionTitle='Independent disabled states'
        firstColumnHeader='Action'
        columnHeaders={['middle']}
        rows={disabledStates.map(({ key, ...actions }) => ({
          variantLabel: key,
          cells: [
            <AiPager
              key={key}
              currentItem={3}
              itemsCount={15}
              onChange={fn()}
              separator='из'
              previousAction={{ ...actions.previousAction, tooltip: 'Текст' }}
              nextAction={{ ...actions.nextAction, tooltip: 'Текст' }}
            />,
          ],
        }))}
      />
      <StoryTable
        sectionTitle='Separator and long caption'
        firstColumnHeader='Content'
        columnHeaders={['separator']}
        rows={[
          ...separators.map((separator, index) => ({
            variantLabel: ['word', 'slash'][index],
            cells: [<AiPager key={index} currentItem={3} itemsCount={15} separator={separator} onChange={fn()} />],
          })),
          {
            variantLabel: 'long',
            cells: [<AiPager key='long' currentItem={3} itemsCount={3000000000} separator='из' onChange={fn()} />],
          },
        ]}
      />
    </div>
  ),
};
