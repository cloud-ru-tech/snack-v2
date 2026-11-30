import { LAYOUT_TYPE } from '@ds/adaptive';
import { TEST_IDS as TOOLBAR_TEST_IDS, Toolbar } from '@ds/toolbar';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoHint, DemoPage, DemoPanel, DemoTitle, LayoutScope } from '#storybook/components';

import { bulkActionPresets } from '../../bulkActions';
import { TEST_IDS } from '../testIds';

const actions = bulkActionPresets.map(action => ({ ...action, onClick: fn().mockName(action.label) }));

function BulkActionsOverflowExample() {
  return (
    <DemoPage>
      <DemoPanel width='wide'>
        <DemoTitle>Массовые действия</DemoTitle>
        <DemoHint>
          Уменьшите ширину области просмотра в Storybook. Действия, которым не хватит места, появятся в меню «⋯».
        </DemoHint>
        <LayoutScope layoutType={LAYOUT_TYPE.Desktop}>
          <Toolbar
            data-test-id={TEST_IDS.root}
            checked
            selectedCount={5}
            showBulkCheckbox={false}
            bulkActions={actions}
          />
        </LayoutScope>
      </DemoPanel>
    </DemoPage>
  );
}

const meta: Meta<typeof BulkActionsOverflowExample> = {
  title: 'Components/Toolbar/Examples/BulkActionsOverflow',
  component: BulkActionsOverflowExample,
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof BulkActionsOverflowExample>;

export const BulkActionsOverflow: Story = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const more = await canvas.findByTestId(TOOLBAR_TEST_IDS.moreBulkActionsButton);
    await expect(canvas.queryByTestId(TOOLBAR_TEST_IDS.deleteAction)).not.toBeInTheDocument();
    await userEvent.click(more);
    const deleteAction = await within(canvasElement.ownerDocument.body).findByTestId(TOOLBAR_TEST_IDS.deleteAction);
    await expect(deleteAction).toBeVisible();
    await userEvent.click(deleteAction);
  },
};
