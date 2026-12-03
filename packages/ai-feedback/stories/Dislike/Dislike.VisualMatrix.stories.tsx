import { isMobileLayout, LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { FORM_STATE, FormState } from '@ds/ai-feedback';
import { ChildThemeProvider, DENSITY } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { LayoutScope, StoryTable } from '#storybook/components';

import { DislikeForm } from '../../src/components/DislikeForm';
import styles from './Dislike.VisualMatrix.module.scss';
import { REASONS } from './reasons';
import { TEST_IDS } from './testIds';

const LAYOUTS = [LAYOUT_TYPE.Desktop, LAYOUT_TYPE.Mobile] as const;
const STATES = [FORM_STATE.Default, FORM_STATE.Ready, FORM_STATE.Loading, FORM_STATE.Error] as const;

function formTestId(layout: LayoutType, state: FormState): string {
  return `${TEST_IDS.form}-${layout}-${state}`;
}

function FormCell({ layout, state }: { layout: LayoutType; state: FormState }) {
  const mobile = isMobileLayout(layout);
  const form = (
    <DislikeForm
      data-test-id={formTestId(layout, state)}
      state={state}
      showSupport={state === FORM_STATE.Error}
      reasons={REASONS}
      reason={state === FORM_STATE.Default ? undefined : REASONS[0].id}
    />
  );

  return (
    <LayoutScope layoutType={layout}>
      <div className={mobile ? styles.mobileCell : styles.desktopCell}>
        {/* В листе Dislike поднимает плотность до comfort: чипы и кнопка размера s становятся 40px. */}
        {mobile ? (
          <ChildThemeProvider value={{ density: DENSITY.Comfort }} className={styles.mobileTheme}>
            {form}
          </ChildThemeProvider>
        ) : (
          form
        )}
      </div>
    </LayoutScope>
  );
}

const meta: Meta<typeof DislikeForm> = {
  title: 'AI/AiFeedback',
  component: DislikeForm,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof DislikeForm>;

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className={styles.grid}>
      <StoryTable
        sectionTitle='State × Layout'
        firstColumnHeader='state'
        columnHeaders={LAYOUTS.map(layout => layout.toUpperCase())}
        rows={STATES.map(state => ({
          variantLabel: state,
          cells: LAYOUTS.map(layout => <FormCell key={layout} layout={layout} state={state} />),
        }))}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByTestId(formTestId(LAYOUT_TYPE.Desktop, FORM_STATE.Default))).toBeVisible();
    await expect(canvas.getByTestId(formTestId(LAYOUT_TYPE.Mobile, FORM_STATE.Error))).toBeVisible();
  },
};
