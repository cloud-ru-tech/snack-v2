import { CardRelation } from '@ds/site-cards';
import { Meta, StoryObj } from '@storybook/react';
import { MouseEvent } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { CARD_RELATION_TEST_IDS } from '../../../src/constants';
import { UPCOMING } from '../fixtures';

const onClick = fn((event: MouseEvent<HTMLAnchorElement>) => event.preventDefault());

const meta: Meta<typeof CardRelation> = {
  title: 'Site/CardRelation/Tests/Interaction',
  component: CardRelation,
  globals: { language: 'en-GB' },
  args: { ...UPCOMING, onClick },
};

export default meta;

export const LinkActivation: StoryObj<typeof CardRelation> = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByTestId(CARD_RELATION_TEST_IDS.link);
    onClick.mockClear();
    await expect(link).toHaveTextContent('Register');

    await userEvent.click(link);
    await expect(onClick).toHaveBeenCalledTimes(1);
    await expect(onClick.mock.calls[0][0].defaultPrevented).toBe(true);

    link.focus();
    await userEvent.keyboard('{Enter}');
    await expect(onClick).toHaveBeenCalledTimes(2);
  },
};
