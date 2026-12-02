import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { PRODUCTS_TEST_IDS, SectionProducts, SectionProductsProps } from '@ds/site-section';
import { ChildThemeProvider, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { LayoutScope } from '#storybook/components';

import { CATEGORIES, DESCRIPTION, FEATURED, ITEMS, PROMO, TITLE } from '../fixtures';

const meta: Meta<typeof SectionProducts> = {
  title: 'Site/SectionProducts/Tests/Interaction',
  component: SectionProducts,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { container: 'new', title: TITLE, description: DESCRIPTION, categories: CATEGORIES, promo: PROMO },
};

export default meta;
type Story = StoryObj<typeof SectionProducts>;

function TestLayout({ layoutType, ...props }: SectionProductsProps & { layoutType: LayoutType }) {
  return (
    <LayoutScope layoutType={layoutType}>
      <ChildThemeProvider
        value={{
          platform:
            layoutType === LAYOUT_TYPE.Mobile || layoutType === LAYOUT_TYPE.Tablet
              ? PLATFORM.WebMobile
              : PLATFORM.WebDesktop,
        }}
      >
        <div style={{ width: { desktop: 1440, desktopSmall: 1024, tablet: 768, mobile: 360 }[layoutType] }}>
          <SectionProducts {...props} />
        </div>
      </ChildThemeProvider>
    </LayoutScope>
  );
}

export const Categories: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [CATEGORIES[0], { value: 'disabled', label: 'Недоступная', disabled: true, items: [] }, CATEGORIES[2]],
    onChange: fn(),
  },
  render: args => <TestLayout {...args} layoutType={LAYOUT_TYPE.Desktop} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const popular = canvas.getByRole('tab', { name: 'Популярное' });
    const network = canvas.getByRole('tab', { name: 'Сети' });
    await userEvent.click(popular);
    await expect(args.onChange).not.toHaveBeenCalled();
    await userEvent.keyboard('{ArrowRight}');
    await expect(network).toHaveFocus();
    await expect(popular).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(args.onChange).toHaveBeenLastCalledWith('network');
    await expect(canvas.getByRole('tabpanel', { name: 'Сети' })).toHaveAttribute(
      'id',
      network.getAttribute('aria-controls'),
    );
    await expect(canvas.queryByTestId(PRODUCTS_TEST_IDS.featured)).not.toBeInTheDocument();
    await expect(canvas.queryByRole('link', { name: 'Название продукта 1' })).not.toBeInTheDocument();
  },
};

export const Controlled: Story = {
  tags: ['dev', 'test'],
  args: { value: 'network', onChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('tab', { name: 'Инфраструктура' }));
    await expect(args.onChange).toHaveBeenLastCalledWith('infrastructure');
    await expect(canvas.getByRole('tab', { name: 'Сети' })).toHaveAttribute('aria-selected', 'true');
  },
};

export const Focus: Story = {
  tags: ['dev', 'test'],
  render: args => <TestLayout {...args} layoutType={LAYOUT_TYPE.Desktop} />,
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByRole('link', { name: 'Название продукта 2' });
    const description = within(card).getByText(ITEMS[1].description ?? '');
    await expect(description).not.toBeVisible();
    card.focus();
    await waitFor(() => expect(description).toBeVisible());
    card.blur();
    await waitFor(() => expect(description).not.toBeVisible());
  },
};

export const Desktop: Story = {
  tags: ['dev', 'test'],
  render: args => <TestLayout {...args} layoutType={LAYOUT_TYPE.Desktop} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const thirdProduct = canvas.getByRole('link', { name: 'Название продукта 3' });
    thirdProduct.focus();
    await userEvent.tab();
    await expect(canvas.getByTestId(PRODUCTS_TEST_IDS.promo)).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole('link', { name: FEATURED.title })).toHaveFocus();
  },
};

const UPDATE_TEST_IDS = {
  input: 'products-category-form-input',
  hide: 'products-hide-category',
  restore: 'products-restore-categories',
  disable: 'products-disable-category',
  clear: 'products-clear-categories',
  release: 'products-release-controlled-value',
} as const;

const FORM_CATEGORIES = CATEGORIES.slice(0, 2).map(category => ({
  ...category,
  items: [],
  featured: {
    title: category.label,
    content: (
      <input aria-label='Конфигурация продукта' defaultValue={category.value} data-test-id={UPDATE_TEST_IDS.input} />
    ),
  },
}));

function CategoryUpdatesExample(args: SectionProductsProps) {
  const [categories, setCategories] = useState(FORM_CATEGORIES);
  const handleHide = () => setCategories(FORM_CATEGORIES.slice(0, 1));
  const handleRestore = () => setCategories(FORM_CATEGORIES);
  const handleDisable = () =>
    setCategories(FORM_CATEGORIES.map((category, index) => ({ ...category, disabled: index === 1 })));
  const handleClear = () => setCategories([]);

  return (
    <>
      <button type='button' data-test-id={UPDATE_TEST_IDS.hide} onClick={handleHide}>
        Удалить категорию
      </button>
      <button type='button' data-test-id={UPDATE_TEST_IDS.disable} onClick={handleDisable}>
        Отключить категорию
      </button>
      <button type='button' data-test-id={UPDATE_TEST_IDS.clear} onClick={handleClear}>
        Очистить список
      </button>
      <button type='button' data-test-id={UPDATE_TEST_IDS.restore} onClick={handleRestore}>
        Вернуть категории
      </button>
      <SectionProducts {...args} categories={categories} promo={undefined} />
    </>
  );
}

export const CategoryUpdates: Story = {
  tags: ['dev', 'test'],
  args: { onChange: fn() },
  render: args => <CategoryUpdatesExample {...args} />,
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    const firstTab = canvas.getByRole('tab', { name: FORM_CATEGORIES[0].label });
    const selectSecond = () => userEvent.click(canvas.getByRole('tab', { name: FORM_CATEGORIES[1].label }));

    await step('forms reset when switching between products', async () => {
      await userEvent.type(canvas.getByTestId(UPDATE_TEST_IDS.input), '-custom');
      await selectSecond();
      await expect(canvas.getByTestId(UPDATE_TEST_IDS.input)).toHaveValue(FORM_CATEGORIES[1].value);
      await userEvent.type(canvas.getByTestId(UPDATE_TEST_IDS.input), '-other');
      await userEvent.click(firstTab);
      await expect(canvas.getByTestId(UPDATE_TEST_IDS.input)).toHaveValue(FORM_CATEGORIES[0].value);
    });

    await step('removed category does not restore an outdated selection', async () => {
      await selectSecond();
      await userEvent.click(canvas.getByTestId(UPDATE_TEST_IDS.hide));
      await expect(firstTab).toHaveAttribute('aria-selected', 'true');
      await userEvent.click(firstTab);
      await userEvent.click(canvas.getByTestId(UPDATE_TEST_IDS.restore));
      await expect(firstTab).toHaveAttribute('aria-selected', 'true');
      await expect(args.onChange).toHaveBeenCalledTimes(3);
    });

    await step('disabled and empty category lists reconcile silently', async () => {
      await selectSecond();
      await userEvent.click(canvas.getByTestId(UPDATE_TEST_IDS.disable));
      await expect(firstTab).toHaveAttribute('aria-selected', 'true');
      await userEvent.click(canvas.getByTestId(UPDATE_TEST_IDS.restore));
      await expect(firstTab).toHaveAttribute('aria-selected', 'true');
      await userEvent.click(canvas.getByTestId(UPDATE_TEST_IDS.clear));
      await expect(canvas.queryByRole('tablist')).not.toBeInTheDocument();
      await userEvent.click(canvas.getByTestId(UPDATE_TEST_IDS.restore));
      await expect(canvas.getByRole('tab', { name: FORM_CATEGORIES[0].label })).toHaveAttribute(
        'aria-selected',
        'true',
      );
      await expect(args.onChange).toHaveBeenCalledTimes(4);
    });
  },
};

function ControlledReleaseExample(args: SectionProductsProps) {
  const [controlled, setControlled] = useState(true);
  const handleRelease = () => setControlled(false);

  return (
    <>
      <button type='button' data-test-id={UPDATE_TEST_IDS.release} onClick={handleRelease}>
        Снять управляемое значение
      </button>
      <SectionProducts {...args} value={controlled ? FORM_CATEGORIES[1].value : undefined} />
    </>
  );
}

export const ControlledRelease: Story = {
  tags: ['dev', 'test'],
  args: { categories: FORM_CATEGORIES, defaultValue: FORM_CATEGORIES[0].value, promo: undefined, onChange: fn() },
  render: args => <ControlledReleaseExample {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole('tab', { name: FORM_CATEGORIES[0].label });
    await userEvent.click(first);
    await expect(canvas.getByRole('tab', { name: FORM_CATEGORIES[1].label })).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(canvas.getByTestId(UPDATE_TEST_IDS.release));
    await expect(first).toHaveAttribute('aria-selected', 'true');
    await expect(args.onChange).toHaveBeenCalledTimes(1);
  },
};

export const StaticPanels: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [
      { value: 'empty', label: 'Без продуктов', items: [] },
      { value: 'static', label: 'Статические продукты', items: [{ ...ITEMS[0], href: undefined, onClick: undefined }] },
    ],
    promo: undefined,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const tab of canvas.getAllByRole('tab')) {
      await userEvent.click(tab);
      await userEvent.tab();
      await expect(canvas.getByTestId(PRODUCTS_TEST_IDS.content)).toHaveFocus();
    }
  },
};

export const NestedHeadings: Story = {
  tags: ['dev', 'test'],
  args: { titleTag: 'h4' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { level: 4, name: TITLE })).toBeVisible();
    await expect(canvas.getByRole('heading', { level: 5, name: FEATURED.title })).toBeVisible();
  },
};

export const Mobile: Story = {
  tags: ['dev', 'test'],
  render: args => <TestLayout {...args} layoutType={LAYOUT_TYPE.Mobile} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('link', { name: 'Текст ссылки' })).toHaveAttribute('href', '#all-products');
  },
};

export const CustomContent: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [
      {
        ...CATEGORIES[0],
        featured: {
          ...FEATURED,
          contentTitle: 'Настройте продукт',
          content: (
            <button type='button' onClick={fn()}>
              Собрать свою конфигурацию
            </button>
          ),
        },
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Собрать свою конфигурацию' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Собрать свою конфигурацию' }));
    await expect(canvas.queryByTestId(PRODUCTS_TEST_IDS.tariff)).not.toBeInTheDocument();
    await expect(canvas.getByText('Настройте продукт')).toBeVisible();
    await expect(canvas.queryByText('Доступные тарифы:')).not.toBeInTheDocument();
  },
};

export const DisabledProducts: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [{ ...CATEGORIES[0], featured: undefined, items: [{ ...ITEMS[0], disabled: true, onClick: fn() }] }],
    promo: { ...PROMO, title: PROMO?.title ?? 'Заголовок', disabled: true, onClick: fn() },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole('link', { name: ITEMS[0].title });
    await expect(card).toHaveAttribute('aria-disabled', 'true');
    await expect(card).toHaveAttribute('tabindex', '-1');
    await expect(card.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))).toBe(false);
    await userEvent.click(card);
    await expect(args.categories[0].items[0].onClick).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByTestId(PRODUCTS_TEST_IDS.promo));
    await expect(args.promo?.onClick).not.toHaveBeenCalled();
  },
};

export const EmptyCategory: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [{ value: 'empty', label: 'Пусто', items: [] }],
    emptyState: 'Продукты появятся позже',
    promo: undefined,
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Продукты появятся позже')).toBeVisible();
  },
};

export const AllDisabled: Story = {
  tags: ['dev', 'test'],
  args: { categories: CATEGORIES.map(category => ({ ...category, disabled: true })), promo: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Ничего не найдено')).toBeVisible();
    await expect(canvas.queryByRole('tabpanel')).not.toBeInTheDocument();
    await expect(canvas.getByRole('tab', { name: 'Популярное' })).toBeDisabled();
  },
};

export const LongContent: Story = {
  tags: ['dev', 'test'],
  args: {
    title: 'КаталогСОченьДлиннымНепрерывнымЗаголовком',
    categories: [
      {
        ...CATEGORIES[0],
        label: 'Категория с длинным названием',
        items: ITEMS.map(item => ({
          ...item,
          title: 'ПродуктСОченьДлиннымНепрерывнымНазванием',
          description:
            'Подробное описание продукта с дополнительными условиями использования и доступными возможностями',
        })),
        featured: { ...FEATURED, title: 'ВыделенныйПродуктСОченьДлиннымНепрерывнымНазванием' },
      },
    ],
    promo: { title: 'ПосмотретьВсеПродуктыНашейПлатформы', href: '#all' },
  },
};
