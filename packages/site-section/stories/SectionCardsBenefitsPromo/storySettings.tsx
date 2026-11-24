import { SectionCardsBenefitsPromo } from '@ds/site-section';
import { Meta } from '@storybook/react';

import { ITEMS, resolveItems } from './fixtures';

export const settings: Meta<typeof SectionCardsBenefitsPromo> = {
  component: SectionCardsBenefitsPromo,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: { title: 'Заголовок', items: ITEMS },
  argTypes: { items: { control: 'object' }, moreButton: { control: 'object' } },
  render: ({ items, ...args }) => <SectionCardsBenefitsPromo {...args} items={resolveItems(items)} />,
};
