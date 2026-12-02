import { APPEARANCE, Button, ICON_POSITION, SIZE, VIEW } from '@ds/button';
import { SettingsSVG } from '@ds/icons/interface/system';
import { VARIANT as TRUNCATE_VARIANT } from '@ds/truncate-string';
import { Meta, StoryObj } from '@storybook/react';
import { ComponentProps, ReactElement } from 'react';

import { StoryTable } from '#storybook/components';

import styles from './styles.module.scss';

const meta: Meta<typeof Button> = {
  title: 'Components/Button/Button',
  component: Button,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Button>;

type ButtonPropsForMatrix = ComponentProps<typeof Button>;

const keySizes = [SIZE.S, SIZE.M, SIZE.L] as const;
const keyAppearances = [APPEARANCE.Primary, APPEARANCE.Neutral, APPEARANCE.Critical] as const;
const keyViews = [VIEW.Filled, VIEW.Outline, VIEW.Tonal, VIEW.Simple, VIEW.Elevated, VIEW.Function] as const;

const compositions: Array<{ key: string; props: ButtonPropsForMatrix }> = [
  { key: 'labelOnly', props: { label: 'Button' } },
  { key: 'iconBefore', props: { label: 'Button', icon: <SettingsSVG /> } },
  {
    key: 'iconAfter',
    props: { label: 'Button', icon: <SettingsSVG />, iconPosition: ICON_POSITION.After },
  },
  { key: 'iconOnly', props: { icon: <SettingsSVG />, 'aria-label': 'Settings' } },
  { key: 'withCounter', props: { label: 'Inbox', counter: { value: 12 } } },
  {
    key: 'counterWithIconAfter',
    props: {
      label: 'Notifications',
      icon: <SettingsSVG />,
      iconPosition: ICON_POSITION.After,
      counter: { value: 5 },
    },
  },
  {
    key: 'iconOnlyCounterAfter',
    props: {
      icon: <SettingsSVG />,
      iconPosition: ICON_POSITION.After,
      counter: { value: 5 },
      'aria-label': 'Settings',
    },
  },
];

const states: Array<{ key: string; extra: Partial<ButtonPropsForMatrix> }> = [
  { key: 'default', extra: {} },
  { key: 'disabled', extra: { disabled: true } },
  { key: 'loading', extra: { loading: true } },
];

function renderButton(props: ButtonPropsForMatrix): ReactElement {
  return <Button {...props} />;
}

export const VisualMatrix: Story = {
  tags: ['test', 'dev'],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className={styles.matrix}>
      <StoryTable
        sectionTitle='Appearance × Size'
        firstColumnHeader='Appearance'
        columnHeaders={keySizes.map(s => s.toUpperCase())}
        rows={keyAppearances.map(appearance => ({
          variantLabel: appearance,
          cells: keySizes.map(size => renderButton({ size, appearance, label: 'Button' })),
        }))}
      />

      <StoryTable
        sectionTitle='View × Appearance'
        firstColumnHeader='View'
        columnHeaders={keyAppearances.map(a => a.toUpperCase())}
        rows={keyViews.map(view => ({
          variantLabel: view,
          cells: keyAppearances.map(appearance => renderButton({ view, appearance, label: 'Button' })),
        }))}
      />

      <StoryTable
        sectionTitle='Composition × Size'
        firstColumnHeader='Composition'
        columnHeaders={keySizes.map(s => s.toUpperCase())}
        rows={compositions.map(({ key, props }) => ({
          variantLabel: key,
          cells: keySizes.map(size => renderButton({ ...props, size })),
        }))}
      />

      <StoryTable
        sectionTitle='fullWidth (container=320px)'
        firstColumnHeader='fullWidth'
        columnHeaders={['Button']}
        rows={[false, true].map(fullWidth => ({
          variantLabel: String(fullWidth),
          cells: [
            <div key={String(fullWidth)} className={styles.narrow}>
              <Button fullWidth={fullWidth} label='Continue' />
            </div>,
          ],
        }))}
      />

      <StoryTable
        sectionTitle='minWidth × Size (short label)'
        firstColumnHeader='minWidth'
        columnHeaders={keySizes.map(s => s.toUpperCase())}
        rows={[true, false].map(minWidth => ({
          variantLabel: String(minWidth),
          cells: keySizes.map(size => renderButton({ size, minWidth, label: 'A' })),
        }))}
      />

      <StoryTable
        sectionTitle='Truncate (container=180px)'
        firstColumnHeader='View / truncate'
        columnHeaders={['Label', 'Icon after', 'Counter', 'Icon after + counter']}
        rows={[
          { view: VIEW.Filled, variant: undefined },
          { view: VIEW.Filled, variant: TRUNCATE_VARIANT.End },
          { view: VIEW.Filled, variant: TRUNCATE_VARIANT.Middle },
          { view: VIEW.Function, variant: TRUNCATE_VARIANT.End },
        ].map(({ view, variant }) => ({
          variantLabel: `${view} / ${variant ?? 'none'}`,
          cells: [
            { key: 'label', props: {} },
            { key: 'icon', props: { icon: <SettingsSVG />, iconPosition: ICON_POSITION.After } },
            { key: 'counter', props: { counter: { value: 12 } } },
            {
              key: 'icon-counter',
              props: { icon: <SettingsSVG />, iconPosition: ICON_POSITION.After, counter: { value: 12 } },
            },
          ].map(({ key, props }) => (
            <div key={key} className={styles.truncate}>
              <Button
                {...props}
                view={view}
                label='Очень длинная подпись кнопки'
                fullWidth
                truncate={variant && { variant }}
              />
            </div>
          )),
        }))}
      />

      <StoryTable
        sectionTitle='State × Composition (view=filled, appearance=primary)'
        firstColumnHeader='State'
        columnHeaders={compositions.map(c => c.key)}
        rows={states.map(({ key, extra }) => ({
          variantLabel: key,
          cells: compositions.map(c =>
            renderButton({ view: VIEW.Filled, appearance: APPEARANCE.Primary, ...c.props, ...extra }),
          ),
        }))}
      />
    </div>
  ),
};
