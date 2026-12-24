import { AiFieldRequest, APPEARANCE } from '@ds/ai-field-request';
import { PlaceholderSVG } from '@ds/icons/interface/system';
import { Meta, StoryObj } from '@storybook/react';
import { ReactElement, useState } from 'react';

import { StoryTable } from '#storybook/components';

import { COLLAPSED_CONTENT_MAX_HEIGHT_PX } from '../../src/constants';
import { CONTENT_TEXT, LONG_CONTENT, QUESTION_PAGER_ACTIONS } from './fixtures';
import styles from './stories.module.scss';
import { TEST_IDS } from './testIds';

const meta: Meta<typeof AiFieldRequest> = {
  title: 'Ai/AiFieldRequest',
  component: AiFieldRequest,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof AiFieldRequest>;

const SHORT_CONTENT = 'Диски будут удалены вместе с машиной.';
const baseProps = {
  title: 'Удалить виртуальную машину?',
  primaryAction: { label: 'Подтвердить' },
  secondaryAction: { label: 'Отмена' },
  hint: 'Подсказка под панелью',
} as const;

const masterProps = {
  title: 'Action [object type]',
  icon: <PlaceholderSVG />,
  content: <span>{CONTENT_TEXT}</span>,
  hint: 'Disclaimer',
  primaryAction: { label: 'Label text' },
  secondaryAction: { label: 'Label text' },
} as const;

type CellProps = Parameters<typeof AiFieldRequest>[0] & { testId: string };

// Владелец состояния раскрытия: без него `open` делает ячейку контролируемой и «Скрыть» не работает.
function Cell({ open: initialOpen = false, testId, ...props }: CellProps): ReactElement {
  const [open, setOpen] = useState(initialOpen);

  return (
    <AiFieldRequest {...props} open={open} onOpenChange={setOpen} className={styles.matrixCell} data-test-id={testId} />
  );
}

function MasterCell({ open, showMore, testId }: Pick<CellProps, 'open' | 'showMore' | 'testId'>) {
  const [currentItem, setCurrentItem] = useState(2);

  return (
    <Cell
      {...masterProps}
      open={open}
      testId={testId}
      showMore={showMore}
      onClose={() => undefined}
      pager={{ ...QUESTION_PAGER_ACTIONS, currentItem, itemsCount: 3, onChange: setCurrentItem }}
    />
  );
}

function renderCell(props: Parameters<typeof AiFieldRequest>[0], testId: string): ReactElement {
  return <Cell {...props} testId={testId} />;
}

export const VisualMatrix: Story = {
  tags: ['test', 'dev'],
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <StoryTable
        className={styles.matrixSection}
        sectionTitle='Appearance × Expanded'
        firstColumnHeader='Appearance'
        columnHeaders={['Collapsed', 'Expanded']}
        rows={Object.values(APPEARANCE).map(appearance => ({
          variantLabel: appearance,
          cells: [
            renderCell({ ...baseProps, appearance, content: LONG_CONTENT }, `${TEST_IDS.root}-${appearance}-collapsed`),
            renderCell(
              { ...baseProps, appearance, content: LONG_CONTENT, open: true },
              `${TEST_IDS.root}-${appearance}-expanded`,
            ),
          ],
        }))}
      />
      <StoryTable
        className={styles.matrixSection}
        sectionTitle='Loading'
        firstColumnHeader='Appearance'
        columnHeaders={['Loading']}
        rows={Object.values(APPEARANCE).map(appearance => ({
          variantLabel: appearance,
          cells: [
            renderCell(
              {
                ...baseProps,
                appearance,
                content: SHORT_CONTENT,
                primaryAction: { label: 'Подтвердить', loading: true },
              },
              `${TEST_IDS.root}-${appearance}-loading`,
            ),
          ],
        }))}
      />
      <StoryTable
        className={styles.matrixSection}
        sectionTitle='Master'
        firstColumnHeader='showMore'
        columnHeaders={['Collapsed', 'Expanded']}
        rows={[
          {
            variantLabel: 'true',
            cells: [
              <MasterCell key='collapsed' showMore testId={`${TEST_IDS.root}-master-collapsed`} />,
              <MasterCell key='expanded' open showMore testId={`${TEST_IDS.root}-master-expanded`} />,
            ],
          },
          {
            variantLabel: 'false',
            cells: [
              <MasterCell
                key='collapsed'
                showMore={false}
                testId={`${TEST_IDS.root}-master-collapsed-without-toggle`}
              />,
              <MasterCell
                key='expanded'
                open
                showMore={false}
                testId={`${TEST_IDS.root}-master-expanded-without-toggle`}
              />,
            ],
          },
        ]}
      />
      <StoryTable
        className={styles.matrixSection}
        sectionTitle='Collapsed maxHeight'
        firstColumnHeader='maxHeight'
        columnHeaders={['Collapsed']}
        rows={[
          {
            variantLabel: String(COLLAPSED_CONTENT_MAX_HEIGHT_PX),
            cells: [
              renderCell(
                { ...baseProps, content: LONG_CONTENT },
                `${TEST_IDS.root}-max-height-${COLLAPSED_CONTENT_MAX_HEIGHT_PX}`,
              ),
            ],
          },
          {
            variantLabel: '44',
            cells: [
              renderCell({ ...baseProps, content: LONG_CONTENT, maxHeight: 44 }, `${TEST_IDS.root}-max-height-44`),
            ],
          },
        ]}
      />
    </>
  ),
};
