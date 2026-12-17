import {
  CONTAINER,
  PERSONAL_MANAGER_TEST_IDS,
  SectionPersonalManager,
  SectionPersonalManagerItem,
  SectionPersonalManagerProps,
} from '@ds/site-section';
import { SECTION_TITLE_TAG } from '@ds/site-section-title';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { ITEMS, MANAGER, PROMO } from '../../demos/examples/PersonalManager';

type PlaygroundItem = Omit<SectionPersonalManagerItem, 'icon'> & { iconId?: string };
type PlaygroundArgs = Omit<SectionPersonalManagerProps, 'items'> & { items?: PlaygroundItem[] };

const iconsById = new Map(ITEMS.map(({ id, icon }) => [id, icon]));
const playgroundItems = ITEMS.map(({ icon, ...item }) => ({ ...item, iconId: icon ? item.id : undefined }));

const meta: Meta<PlaygroundArgs> = {
  title: 'Site/Section/SectionPersonalManager',
  component: SectionPersonalManager,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: {
    container: CONTAINER.New,
    titleTag: 'h2',
    manager: MANAGER,
    items: playgroundItems,
    promo: PROMO,
    'data-test-id': PERSONAL_MANAGER_TEST_IDS.root,
  },
  render: ({ items, ...props }) => (
    <SectionPersonalManager
      {...props}
      items={items?.map(({ iconId, ...item }) => ({ ...item, icon: iconId ? iconsById.get(iconId) : undefined }))}
    />
  ),
  argTypes: {
    container: { control: 'radio', options: Object.values(CONTAINER) },
    titleTag: { control: 'select', options: Object.values(SECTION_TITLE_TAG) },
    manager: { control: 'object', type: { name: 'object', value: {} } },
    items: { control: 'object', type: { name: 'array', value: { name: 'object', value: {} } } },
    promo: { control: 'object', type: { name: 'object', value: {} } },
  },
};

export default meta;
type Story = StoryObj<PlaygroundArgs>;

export const WithSectionTitle: Story = {
  args: { title: 'Section heading' },
};

export const Playground: Story = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId(PERSONAL_MANAGER_TEST_IDS.root)).toBeVisible();
  },
};
