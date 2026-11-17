import { APPEARANCE, Appearance, ORIENTATION, SIZE, TabsSegmented } from '@ds/site-tabs-segmented';
import { Meta, StoryObj } from '@storybook/react';
import { ReactNode } from 'react';

import { StoryTable } from '#storybook/components';

import { AccentBackdrop, ITEMS, ITEMS_WITH_DISABLED, LONG_ITEMS, MANY_ITEMS, RICH_ITEMS } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof TabsSegmented> = {
  title: 'Site/TabsSegmented',
  component: TabsSegmented,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof TabsSegmented>;

const APPEARANCES = Object.values(APPEARANCE);
const SIZES = Object.values(SIZE);

function Surface({ appearance, children }: { appearance: Appearance; children: ReactNode }) {
  return appearance === APPEARANCE.OnAccent ? <AccentBackdrop>{children}</AccentBackdrop> : children;
}

/** Вертикальный ряд в контейнере ширины бокового меню: ряд растягивается на его ширину. */
function SideMenu({ children }: { children: ReactNode }) {
  return <div className={styles.sideMenu}>{children}</div>;
}

const HORIZONTAL_STATES = [
  {
    label: 'disabled item',
    render: (appearance: Appearance) => <TabsSegmented items={ITEMS_WITH_DISABLED} appearance={appearance} />,
  },
  {
    label: 'wrap',
    render: (appearance: Appearance) => (
      <div className={styles.narrow}>
        <TabsSegmented items={MANY_ITEMS} appearance={appearance} wrap />
      </div>
    ),
  },
  {
    label: 'scroll (no wrap)',
    render: (appearance: Appearance) => (
      <div className={styles.narrow}>
        <TabsSegmented items={MANY_ITEMS} appearance={appearance} />
      </div>
    ),
  },
];

const VERTICAL_STATES = [
  {
    label: 'label only',
    render: (appearance: Appearance) => (
      <SideMenu>
        <TabsSegmented items={ITEMS} orientation={ORIENTATION.Vertical} appearance={appearance} />
      </SideMenu>
    ),
  },
  {
    label: 'disabled item',
    render: (appearance: Appearance) => (
      <SideMenu>
        <TabsSegmented
          items={ITEMS_WITH_DISABLED}
          orientation={ORIENTATION.Vertical}
          appearance={appearance}
          defaultValue='data'
        />
      </SideMenu>
    ),
  },
  {
    label: 'long text, no link',
    render: (appearance: Appearance) => (
      <SideMenu>
        <TabsSegmented items={LONG_ITEMS} orientation={ORIENTATION.Vertical} appearance={appearance} />
      </SideMenu>
    ),
  },
];

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className={styles.matrix}>
      <StoryTable
        cellAlign='start'
        sectionTitle='Horizontal: Appearance × Size'
        firstColumnHeader='appearance'
        columnHeaders={SIZES}
        rows={APPEARANCES.map(appearance => ({
          variantLabel: appearance,
          cells: SIZES.map(size => (
            <Surface key={size} appearance={appearance}>
              <TabsSegmented items={ITEMS} size={size} appearance={appearance} />
            </Surface>
          )),
        }))}
      />
      <StoryTable
        cellAlign='start'
        sectionTitle='Horizontal: State × Appearance'
        firstColumnHeader='state'
        columnHeaders={APPEARANCES}
        rows={HORIZONTAL_STATES.map(({ label, render }) => ({
          variantLabel: label,
          cells: APPEARANCES.map(appearance => (
            <Surface key={appearance} appearance={appearance}>
              {render(appearance)}
            </Surface>
          )),
        }))}
      />
      <StoryTable
        cellAlign='start'
        sectionTitle='Vertical: Appearance × Size'
        firstColumnHeader='appearance'
        columnHeaders={SIZES}
        rows={APPEARANCES.map(appearance => ({
          variantLabel: appearance,
          cells: SIZES.map(size => (
            <Surface key={size} appearance={appearance}>
              <SideMenu>
                <TabsSegmented
                  items={RICH_ITEMS}
                  orientation={ORIENTATION.Vertical}
                  size={size}
                  appearance={appearance}
                />
              </SideMenu>
            </Surface>
          )),
        }))}
      />
      <StoryTable
        cellAlign='start'
        sectionTitle='Vertical: State × Appearance'
        firstColumnHeader='state'
        columnHeaders={APPEARANCES}
        rows={VERTICAL_STATES.map(({ label, render }) => ({
          variantLabel: label,
          cells: APPEARANCES.map(appearance => (
            <Surface key={appearance} appearance={appearance}>
              {render(appearance)}
            </Surface>
          )),
        }))}
      />
    </div>
  ),
};
