import { SectionLeading } from '@ds/site-section';
import { StoryObj } from '@storybook/react';

import { settings } from './storySettings';

const meta = { ...settings, title: 'Site/Section/SectionLeading' };

export default meta;
type Story = StoryObj<typeof SectionLeading>;

export const Playground: Story = { tags: ['dev', 'test'] };
