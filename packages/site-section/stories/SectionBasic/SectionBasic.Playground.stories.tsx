import { CONTAINER, SectionBasic, SectionBasicProps } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import {
  BACKGROUND_ARG_TYPES,
  BACKGROUND_STORY_ARGS,
  BackgroundStoryArgs,
  getBackgrounds,
} from '../shared/backgrounds';
import { ContentPlaceholder, DESCRIPTION, FILTERS, TABS, TITLE } from './fixtures';
import { TEST_IDS } from './testIds';

type StoryProps = SectionBasicProps &
  BackgroundStoryArgs & {
    showTabs: boolean;
    showFilters: boolean;
    showPagination: boolean;
    showMoreButton: boolean;
  };

const meta: Meta<StoryProps> = {
  title: 'Site/SectionBasic',
  component: SectionBasic,
  parameters: { layout: 'fullscreen' },
  args: {
    container: CONTAINER.New,
    ...BACKGROUND_STORY_ARGS,
    title: TITLE,
    description: DESCRIPTION,
    showTabs: true,
    showFilters: true,
    showPagination: true,
    showMoreButton: true,
    'data-test-id': TEST_IDS.root,
  },
  argTypes: {
    ...BACKGROUND_ARG_TYPES,
    showTabs: { name: '[Stories]: showTabs', control: 'boolean' },
    showFilters: { name: '[Stories]: showFilters', control: 'boolean' },
    showPagination: { name: '[Stories]: showPagination', control: 'boolean' },
    showMoreButton: { name: '[Stories]: showMoreButton', control: 'boolean' },
    tabBarItems: { table: { disable: true } },
    tabBarValue: { table: { disable: true } },
    onTabBarChange: { table: { disable: true } },
    filterItems: { table: { disable: true } },
    pagination: { table: { disable: true } },
    moreButton: { table: { disable: true } },
    children: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

const onMoreButtonClick = fn();

function PlaygroundRender({
  backgroundColorScheme,
  backgroundFill,
  containerColorScheme,
  containerType,
  containerFill,
  showTabs,
  showFilters,
  showPagination,
  showMoreButton,
  ...args
}: StoryProps) {
  const [page, setPage] = useState(1);

  return (
    <DemoPage>
      <DemoPanel width='fluid'>
        <SectionBasic
          {...args}
          {...getBackgrounds({
            backgroundColorScheme,
            backgroundFill,
            containerColorScheme,
            containerType,
            containerFill,
          })}
          tabBarItems={showTabs ? TABS : undefined}
          filterItems={showFilters ? FILTERS : undefined}
          pagination={showPagination ? { total: 10, page, onChange: setPage } : undefined}
          moreButton={showMoreButton ? { onClick: onMoreButtonClick } : undefined}
        >
          <ContentPlaceholder />
        </SectionBasic>
      </DemoPanel>
    </DemoPage>
  );
}

export const Playground: Story = {
  tags: ['dev', 'test'],
  render: args => <PlaygroundRender {...args} />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId(TEST_IDS.root)).toBeVisible();
  },
};
