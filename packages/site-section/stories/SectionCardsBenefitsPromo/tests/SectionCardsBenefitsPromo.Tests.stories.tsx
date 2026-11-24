import { BENEFITS_PROMO_TEST_IDS as TEST_IDS,SectionCardsBenefitsPromo } from '@ds/site-section';
import { StoryObj } from '@storybook/react';
import { MouseEvent } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { ITEMS, LEGACY_PROPS } from '../fixtures';
import { settings } from '../storySettings';

const meta = { ...settings, title: 'Site/Section/SectionCardsBenefitsPromo/Tests' };

export default meta;
type Story = StoryObj<typeof SectionCardsBenefitsPromo>;

export const WithDescription: Story = { tags: ['dev', 'test'], args: { description: 'Почему мы' } };
export const WithMoreButton: Story = {
  tags: ['dev', 'test'],
  args: { moreButton: { onClick: fn(), 'data-test-id': 'benefits-more' } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId('benefits-more');

    for (const card of canvas.getAllByTestId(TEST_IDS.card)) {
      await expect(card).not.toHaveAttribute('tabindex');
    }
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.click(button);
    await expect(args.moreButton?.onClick).toHaveBeenCalledTimes(1);
  },
};
export const Empty: Story = { tags: ['dev', 'test'], args: { items: [] } };
export const LongContent: Story = {
  tags: ['dev', 'test'],
  args: {
    items: ITEMS.map(item => ({
      ...item,
      title: 'Очень длинный заголовок преимущества для облачных сервисов и AI',
      link: '#benefit',
      description:
        'Подробное описание преимущества с дополнительными условиями использования и сведениями о доступных возможностях сервиса.',
    })),
  },
};
export const LegacyProps: Story = {
  tags: ['dev', 'test'],
  args: LEGACY_PROPS,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByTestId(TEST_IDS.root)).toHaveAttribute('id', 'about');
    await expect(canvas.getByText('Почему мы')).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Персональный ИИ-помощник в облаке' })).toHaveAttribute(
      'href',
      '#ai-assistant',
    );
    await expect(canvas.getAllByTestId(TEST_IDS.icon)[0].querySelector('svg')).not.toBeNull();
  },
};
export const CardAction: Story = {
  tags: ['dev', 'test'],
  args: { items: [{ ...ITEMS[0], onClick: fn() }] },
  play: async ({ canvasElement, args }) => {
    const card = within(canvasElement).getByRole('button', { name: ITEMS[0].title });

    card.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.items[0].onClick).toHaveBeenCalledTimes(2);
  },
};

export const HeadingHierarchy: Story = {
  tags: ['dev', 'test'],
  args: { titleTag: 'h1', 'aria-label': 'Преимущества' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Заголовок');
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(6);
    await expect(canvas.getByTestId(TEST_IDS.root)).toHaveAttribute('aria-label', 'Преимущества');
  },
};

export const DisabledItem: Story = {
  tags: ['dev', 'test'],
  args: { items: [{ ...ITEMS[0], link: '#benefit', disabled: true, onClick: fn() }] },
  play: async ({ canvasElement, args }) => {
    const card = within(canvasElement).getByTestId(TEST_IDS.card);
    await expect(card).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(card);
    await expect(args.items[0].onClick).not.toHaveBeenCalled();
    await expect(within(card).queryByRole('link')).not.toBeInTheDocument();
  },
};

export const IconFormats: Story = {
  tags: ['dev', 'test'],
  args: {
    items: ['fragment', 'memo', 'forwardRef'].map(icon => ({ ...ITEMS[0], icon })),
  },
  play: async ({ canvasElement }) => {
    const icons = within(canvasElement).getAllByTestId(TEST_IDS.icon);
    for (const icon of icons) {
      const svg = icon.querySelector('svg');
      await expect(svg).not.toBeNull();
      await expect(svg?.getBoundingClientRect().width).toBe(icon.getBoundingClientRect().width);
      await expect(svg?.getBoundingClientRect().height).toBe(icon.getBoundingClientRect().height);
    }
  },
};

const onPrimaryLinkClick = fn((event: MouseEvent<HTMLDivElement | HTMLAnchorElement>) => {
  event.preventDefault();
  return event.currentTarget.tagName;
});

export const LinkAction: Story = {
  tags: ['dev', 'test'],
  args: { items: [{ ...ITEMS[0], link: '#benefit', onClick: onPrimaryLinkClick }] },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByTestId(TEST_IDS.cardLink);
    const initialHash = window.location.hash;
    await userEvent.click(link);
    await expect(onPrimaryLinkClick).toHaveBeenCalledTimes(1);
    await expect(onPrimaryLinkClick).toHaveReturnedWith('A');
    await expect(window.location.hash).toBe(initialHash);
  },
};

export const DescriptionLinkAction: Story = {
  tags: ['dev', 'test'],
  args: {
    items: [{ ...ITEMS[0], description: '<a href="#docs">Документация</a>', onClick: fn() }],
  },
  play: async ({ canvasElement, args }) => {
    const card = within(canvasElement).getByTestId(TEST_IDS.card);
    card.focus();
    const descriptionLink = await within(card).findByRole('link', { name: 'Документация' });
    descriptionLink.addEventListener('click', event => event.preventDefault(), { once: true });
    await userEvent.click(descriptionLink);
    await expect(args.items[0].onClick).not.toHaveBeenCalled();
    await userEvent.click(card);
    await expect(args.items[0].onClick).toHaveBeenCalledTimes(1);
  },
};
