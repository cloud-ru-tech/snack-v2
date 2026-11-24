import { SectionCardsBenefitsPromo } from '@ds/site-section';
import { StoryObj } from '@storybook/react';

import { settings } from './storySettings';

const meta = { ...settings, title: 'Site/Section/SectionCardsBenefitsPromo' };

export default meta;
type Story = StoryObj<typeof SectionCardsBenefitsPromo>;

export const Playground: Story = { tags: ['dev', 'test'] };
