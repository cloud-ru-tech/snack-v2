import { AiFieldRequest, AiFieldRequestProps, APPEARANCE } from '@ds/ai-field-request';
import { PlaceholderSVG } from '@ds/icons/interface/system';
import { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/preview-api';
import { expect, fn, within } from 'storybook/test';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { COLLAPSED_CONTENT_MAX_HEIGHT_PX } from '../../src/constants';
import { LONG_CONTENT, QUESTION_PAGER_ACTIONS } from './fixtures';
import styles from './stories.module.scss';
import { TEST_IDS } from './testIds';

const QUESTION_COUNT = 3;

type PlaygroundArgs = AiFieldRequestProps & {
  showIcon: boolean;
  showClose: boolean;
  showPagination: boolean;
  showDisclaimer: boolean;
  currentItem: number;
};

const meta: Meta<PlaygroundArgs> = {
  title: 'Ai/AiFieldRequest',
  component: AiFieldRequest,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Удалить виртуальную машину?',
    content: LONG_CONTENT,
    hint: 'Подсказка под панелью',
    appearance: APPEARANCE.Primary,
    maxHeight: COLLAPSED_CONTENT_MAX_HEIGHT_PX,
    open: false,
    showMore: true,
    showIcon: false,
    showClose: false,
    showPagination: false,
    showDisclaimer: true,
    currentItem: 2,
    primaryAction: { label: 'Подтвердить', onClick: fn() },
    secondaryAction: { label: 'Отмена', onClick: fn() },
    onClose: fn(),
    onOpenChange: fn(),
    'data-test-id': TEST_IDS.root,
  },
  argTypes: {
    title: { control: 'text' },
    content: { control: 'text' },
    hint: { control: 'text', if: { arg: 'showDisclaimer', eq: true } },
    primaryAction: { control: 'object' },
    secondaryAction: { control: 'object' },
    appearance: {
      control: 'inline-radio',
      options: Object.values(APPEARANCE),
    },
    maxHeight: {
      control: { type: 'number', min: 16, step: 16 },
    },
    showMore: { control: 'boolean' },
    open: { control: 'boolean' },
    showIcon: { control: 'boolean' },
    showClose: { control: 'boolean' },
    showPagination: { control: 'boolean' },
    showDisclaimer: { control: 'boolean' },
    currentItem: {
      control: { type: 'number', min: 1, max: QUESTION_COUNT, step: 1 },
      if: { arg: 'showPagination', eq: true },
    },
    onOpenChange: { table: { disable: true } },
    onClose: { table: { disable: true } },
    icon: { table: { disable: true } },
    pager: { table: { disable: true } },
  },
  render: function Render({
    content,
    hint,
    showIcon,
    showClose,
    showPagination,
    showDisclaimer,
    currentItem,
    ...args
  }) {
    const [, updateArgs] = useArgs<PlaygroundArgs>();
    const handleOpenChange = (open: boolean) => {
      updateArgs({ open });
      args.onOpenChange?.(open);
    };

    const pager = showPagination
      ? {
          ...QUESTION_PAGER_ACTIONS,
          currentItem,
          itemsCount: QUESTION_COUNT,
          onChange: (nextItem: number) => updateArgs({ currentItem: nextItem }),
        }
      : undefined;

    return (
      <DemoPage>
        <DemoPanel>
          <DemoTitle>Playground</DemoTitle>
          <DemoHint>Панель Field Request: заголовок, контент, раскрытие и кнопки действий.</DemoHint>
          <DemoActions align='start'>
            <AiFieldRequest
              {...args}
              content={typeof content === 'string' && content !== '' ? <span>{content}</span> : content}
              hint={showDisclaimer && hint}
              icon={showIcon ? <PlaceholderSVG /> : undefined}
              onClose={showClose ? args.onClose : undefined}
              pager={pager}
              onOpenChange={handleOpenChange}
              className={styles.root}
            />
          </DemoActions>
        </DemoPanel>
      </DemoPage>
    );
  },
};

export default meta;
type Story = StoryObj<PlaygroundArgs>;

export const Playground: Story = {
  tags: ['dev', 'test'],

  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId(TEST_IDS.root)).toBeVisible();
  },
};
