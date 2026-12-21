import { LAYOUT_TYPE } from '@ds/adaptive';
import { CONTAINER, LEADING_TEST_IDS as TEST_IDS, SectionLeading, SectionLeadingProps } from '@ds/site-section';
import { ChildThemeProvider, COLOR_SCHEME, ColorScheme } from '@ds/theme';
import { StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { LayoutScope } from '#storybook/components';

import { AWARDS_LINK, ITEMS, LEGACY_PROPS } from '../fixtures';
import { settings } from '../storySettings';
import { TEST_IDS as STORY_TEST_IDS } from '../testIds';

const meta = { ...settings, title: 'Site/Section/SectionLeading/Tests' };

export default meta;
type Story = StoryObj<typeof SectionLeading>;

function ThemeSwitchPreview(props: SectionLeadingProps) {
  const [colorScheme, setColorScheme] = useState<ColorScheme>(COLOR_SCHEME.Light);

  return (
    <ChildThemeProvider value={{ colorScheme }}>
      <button type='button' onClick={() => setColorScheme(COLOR_SCHEME.Light)}>
        Светлая тема
      </button>
      <button type='button' onClick={() => setColorScheme(COLOR_SCHEME.Dark)}>
        Тёмная тема
      </button>
      <SectionLeading {...props} />
    </ChildThemeProvider>
  );
}

export const ThemeSwitch: Story = {
  tags: ['dev', 'test'],
  render: args => <ThemeSwitchPreview {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const title = canvas.getByRole('heading', { level: 2, name: 'Заголовок' });
    const card = canvas.getByTestId('leading-card-0');

    const initialTitleColor = getComputedStyle(title).color;
    const initialCardColor = getComputedStyle(card).backgroundColor;

    await userEvent.click(canvas.getByRole('button', { name: 'Тёмная тема' }));
    await waitFor(() => expect(getComputedStyle(title).color).not.toBe(initialTitleColor));
    await expect(getComputedStyle(card).backgroundColor).toBe(initialCardColor);

    await userEvent.click(canvas.getByRole('button', { name: 'Светлая тема' }));
    await waitFor(() => expect(getComputedStyle(title).color).toBe(initialTitleColor));
    await expect(getComputedStyle(card).backgroundColor).toBe(initialCardColor);
    await expect(card.isConnected).toBe(true);
  },
};

export const WithMoreButton: Story = {
  tags: ['dev', 'test'],
  args: {
    ...LEGACY_PROPS,
    container: CONTAINER.Old,
    moreButton: { ...AWARDS_LINK, 'data-test-id': STORY_TEST_IDS.moreButton },
  },
};

export const MoreButtonAction: Story = {
  tags: ['dev', 'test'],
  args: { moreButton: { onClick: fn(), 'data-test-id': STORY_TEST_IDS.moreButton } },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByTestId(STORY_TEST_IDS.moreButton);

    await expect(button).toHaveRole('button');
    await expect(button).toHaveAccessibleName('Показать еще');
    await userEvent.click(button);
    await expect(args.moreButton?.onClick).toHaveBeenCalledTimes(1);
  },
};

export const WithoutFootnote: Story = { tags: ['dev', 'test'], args: { footerDescription: undefined } };
export const WithoutHeader: Story = { tags: ['dev', 'test'], args: { title: undefined } };
export const Empty: Story = {
  tags: ['dev', 'test'],
  args: { items: [] },
};
export const LongContent: Story = {
  tags: ['dev', 'test'],
  args: {
    items: ITEMS.map(item => ({
      ...item,
      label: 'Длинное название достижения в области облачных технологий для бизнеса',
      description: 'Подробное описание исследования, подтверждающего лидерство компании на рынке облачных сервисов.',
    })),
  },
};

export const LegacyProps: Story = {
  tags: ['dev', 'test'],
  args: LEGACY_PROPS,
  render: args => <SectionLeading {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId(TEST_IDS.root);
    const heading = canvas.getByRole('heading', { name: args.title });

    await expect(root).toHaveAttribute('id', 'leading-legacy');
    await expect(root).toHaveAttribute('data-container', args.container);
    await expect(root).toHaveClass('legacy-leading');
    await expect(canvas.getByRole('heading', { name: '№1 по темпам роста IaaS' })).toBeVisible();
    await expect(heading).toBeVisible();
    await expect(heading).toHaveProperty('tagName', (args.titleTag ?? 'h2').toUpperCase());
    await expect(canvas.getByTestId('legacy-iaas')).toHaveAttribute(
      'data-layout-type',
      root.getAttribute('data-layout-type'),
    );
  },
};

export const HeadingHierarchy: Story = {
  tags: ['dev', 'test'],
  args: { titleTag: 'h4', itemTitleTag: 'h5' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { level: 4 })).toBeVisible();
    await expect(canvas.getAllByTestId(TEST_IDS.cardTitle)[0]).toHaveProperty('tagName', 'H5');
  },
};

function LayoutSwitchPreview(props: SectionLeadingProps) {
  const [mobile, setMobile] = useState(false);

  return (
    <LayoutScope layoutType={mobile ? LAYOUT_TYPE.Mobile : LAYOUT_TYPE.Desktop}>
      <button type='button' onClick={() => setMobile(!mobile)}>
        Переключить раскладку
      </button>
      <SectionLeading {...props} />
    </LayoutScope>
  );
}

export const LayoutSwitch: Story = {
  tags: ['dev', 'test'],
  render: args => <LayoutSwitchPreview {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId(TEST_IDS.cards)).toHaveAttribute('data-layout-type', LAYOUT_TYPE.Desktop);
    await userEvent.click(canvas.getByRole('button', { name: 'Переключить раскладку' }));
    await expect(canvas.getByTestId(TEST_IDS.cards)).toHaveAttribute('data-layout-type', LAYOUT_TYPE.Mobile);
    await expect(canvas.getAllByTestId(TEST_IDS.cardTitle)).toHaveLength(3);
  },
};
