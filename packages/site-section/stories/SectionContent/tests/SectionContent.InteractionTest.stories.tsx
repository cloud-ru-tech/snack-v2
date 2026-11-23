import { CONTAINER, SectionContent } from '@ds/site-section';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { DESCRIPTION, IMAGE, TITLE } from '../fixtures';
import { TEST_IDS } from '../testIds';

const meta: Meta<typeof SectionContent> = {
  title: 'Site/Section/SectionContent/Tests/Interaction',
  component: SectionContent,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    container: CONTAINER.New,
    title: TITLE,
    description: DESCRIPTION,
    // Изображение не фокусируется: Tab попадает сразу на кнопку.
    media: IMAGE,
    button: { label: 'Подробнее', onClick: fn() },
    'data-test-id': TEST_IDS.sectionContent,
  },
};

export default meta;
type Story = StoryObj<typeof SectionContent>;

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: args => (
    <DemoPage>
      <DemoPanel width='fluid'>
        <DemoTitle>InteractionTest</DemoTitle>
        <DemoHint>Кнопка под текстом вызывает `button.onClick` по клику и с клавиатуры: Tab, затем Enter.</DemoHint>
        <SectionContent {...args} />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ args, canvasElement, step }) => {
    const button = within(canvasElement).getByTestId(TEST_IDS.actionButton);

    await step('click: button calls onClick', async () => {
      await userEvent.click(button);
      await expect(args.button?.onClick).toHaveBeenCalledTimes(1);
    });

    await step('keyboard: Tab focuses the button, Enter calls onClick', async () => {
      button.blur();
      await userEvent.tab();
      await expect(button).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(args.button?.onClick).toHaveBeenCalledTimes(2);
    });
  },
};
