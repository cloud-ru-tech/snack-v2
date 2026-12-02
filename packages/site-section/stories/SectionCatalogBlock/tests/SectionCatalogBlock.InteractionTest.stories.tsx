import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { MultiCloudSVG } from '@ds/icons/interface/web';
import { CATALOG_TEST_IDS, SectionCatalogBlock, SectionCatalogBlockProps } from '@ds/site-section';
import { ChildThemeProvider, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { LayoutScope } from '#storybook/components';

import cloudUrl from '../../../../icons/svgs/web/Interface/S/Clouds/MultiCloud.svg?url';
import { CatalogExample } from '../CatalogExample';
import { CATEGORIES, DESCRIPTION, FOOTER, LIST, TITLE } from '../fixtures';

const onCategoryChange = fn();
const onCardClick = fn();
const onMoreClick = fn();
const onLegacyCardClick = fn((event: { preventDefault(): void }) => event.preventDefault());

const meta: Meta<typeof SectionCatalogBlock> = {
  title: 'Site/SectionCatalogBlock/Tests/Interaction',
  component: SectionCatalogBlock,
  render: args => <CatalogExample {...args} />,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    container: 'new',
    title: TITLE,
    description: DESCRIPTION,
    footer: FOOTER,
    categories: CATEGORIES,
  },
};

export default meta;
type Story = StoryObj<typeof SectionCatalogBlock>;

export const PanelSemantics: Story = {
  tags: ['dev', 'test'],
  args: { titleTag: 'h4' },
  render: args => (
    <>
      <CatalogExample {...args} />
      <CatalogExample {...args} />
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roots = canvas.getAllByTestId(CATALOG_TEST_IDS.root);
    const panelIds = new Set<string>();

    for (const root of roots) {
      const section = within(root);
      const panel = section.getByRole('tabpanel', { name: CATEGORIES[0].label });
      panelIds.add(panel.id);
      for (const tab of section.getAllByRole('tab')) {
        await expect(tab).toHaveAttribute('aria-controls', panel.id);
      }
      await expect(section.getByRole('heading', { level: 4, name: TITLE })).toBeVisible();
      await expect(section.getByRole('heading', { level: 5, name: CATEGORIES[0].label })).toBeVisible();
      await expect(section.getByRole('heading', { level: 6, name: LIST[0].title })).toBeVisible();
      section.getByRole('tab', { name: CATEGORIES[0].label }).focus();
      await userEvent.tab();
      await expect(panel).toHaveFocus();
    }

    await expect(panelIds.size).toBe(roots.length);
  },
};

function CatalogTestLayout({ layoutType, ...props }: SectionCatalogBlockProps & { layoutType: LayoutType }) {
  return (
    <LayoutScope layoutType={layoutType}>
      <ChildThemeProvider
        value={{
          platform:
            layoutType === LAYOUT_TYPE.Tablet || layoutType === LAYOUT_TYPE.Mobile
              ? PLATFORM.WebMobile
              : PLATFORM.WebDesktop,
        }}
      >
        <div style={{ width: { desktop: 1440, desktopSmall: 1024, tablet: 768, mobile: 360 }[layoutType] }}>
          <CatalogExample
            {...props}
            onCategorySelect={onCategoryChange}
            categories={[
              props.categories[0],
              { id: 'disabled', label: 'Недоступная', list: [], disabled: true },
              ...props.categories.slice(1),
            ].map(category => ({
              ...category,
              list: category.list.map(group => ({
                ...group,
                moreButton: { label: 'Ещё сервисы', onClick: onMoreClick },
                items: group.items.map(item => ({ ...item, href: undefined, onClickElement: onCardClick })),
              })),
            }))}
          />
        </div>
      </ChildThemeProvider>
    </LayoutScope>
  );
}

export const InteractionTest: Story = {
  tags: ['dev', 'test'],
  render: args => <CatalogTestLayout {...args} layoutType={LAYOUT_TYPE.Desktop} />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const popular = canvas.getByRole('tab', { name: 'Популярное' });
    const infrastructure = canvas.getByRole('tab', { name: 'Инфраструктура' });

    await expect(canvas.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');

    await step('keyboard skips disabled categories; focus and selection are separate', async () => {
      await userEvent.click(popular);
      await expect(onCategoryChange).not.toHaveBeenCalled();
      await userEvent.keyboard('{ArrowDown}');
      await expect(infrastructure).toHaveFocus();
      await expect(popular).toHaveAttribute('aria-selected', 'true');
      await userEvent.keyboard('{Enter}');
      await expect(infrastructure).toHaveAttribute('aria-selected', 'true');
      await expect(onCategoryChange).toHaveBeenLastCalledWith('infrastructure');
      await expect(canvas.getByTestId(CATALOG_TEST_IDS.categoryTitle)).toHaveTextContent('Инфраструктура');
      await expect(canvas.queryByTestId(`${CATALOG_TEST_IDS.group}-solutions`)).not.toBeInTheDocument();
    });

    await step('Home/End and Up move focus through enabled categories', async () => {
      await userEvent.keyboard('{End}');
      await expect(canvas.getByRole('tab', { name: 'Управление и администрирование' })).toHaveFocus();
      await userEvent.keyboard('{Home}');
      await expect(popular).toHaveFocus();
      await userEvent.keyboard('{ArrowUp}');
      await expect(canvas.getByRole('tab', { name: 'Управление и администрирование' })).toHaveFocus();
    });

    await step('card and more actions preserve legacy click callbacks', async () => {
      const card = canvas.getByTestId('card-products-0');
      await expect(card.tagName).toBe('DIV');
      await userEvent.click(card);
      await expect(onCardClick).toHaveBeenCalledTimes(1);
      await userEvent.keyboard('{Enter}');
      await expect(onCardClick).toHaveBeenCalledTimes(2);
      await userEvent.click(canvas.getByTestId('catalog-more-products'));
      await expect(onMoreClick).toHaveBeenCalledTimes(1);
      await expect(canvas.getByTestId('all-services')).toHaveAttribute('href', '/products');
    });
  },
};

export const Mobile: Story = {
  tags: ['dev', 'test'],
  render: args => <CatalogTestLayout {...args} layoutType={LAYOUT_TYPE.Mobile} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getByRole('tablist');
    await expect(tabs).toHaveAttribute('aria-orientation', 'horizontal');
    await userEvent.click(canvas.getByRole('tab', { name: 'Популярное' }));
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('tab', { name: 'Инфраструктура' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByTestId(CATALOG_TEST_IDS.categoryTitle)).toHaveTextContent('Инфраструктура');
  },
};

export const ControlledValue: Story = {
  tags: ['dev', 'test'],
  args: {
    selectedCategory: CATEGORIES[2],
    onCategorySelect: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('tab', { name: 'Инфраструктура' }));
    await expect(args.onCategorySelect).toHaveBeenLastCalledWith('infrastructure');
    await expect(canvas.getByRole('tab', { name: 'Сети' })).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByTestId(CATALOG_TEST_IDS.categoryTitle)).toHaveTextContent('Сети');
  },
};

export const Tablet: Story = {
  tags: ['dev', 'test'],
  render: args => <CatalogTestLayout {...args} layoutType={LAYOUT_TYPE.Tablet} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('tablist')).toHaveAttribute('aria-orientation', 'horizontal');
  },
};

export const PreparedCategory: Story = {
  tags: ['dev', 'test'],
  args: {
    selectedCategory: { ...CATEGORIES[0], label: 'Подготовленная категория', list: [LIST[2]] },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId(CATALOG_TEST_IDS.categoryTitle)).toHaveTextContent('Подготовленная категория');
    await expect(canvas.getByTestId(`${CATALOG_TEST_IDS.group}-marketplace`)).toBeVisible();
    await expect(canvas.queryByTestId(`${CATALOG_TEST_IDS.group}-products`)).not.toBeInTheDocument();
  },
};

export const WithoutSelection: Story = {
  tags: ['dev', 'test'],
  render: args => <SectionCatalogBlock {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Ничего не найдено')).toBeVisible();
    await expect(canvas.queryByTestId(CATALOG_TEST_IDS.categoryTitle)).not.toBeInTheDocument();
    await expect(canvas.getByRole('tab', { name: 'Популярное' })).toHaveAttribute('aria-selected', 'false');
  },
};

export const LegacyData: Story = {
  tags: ['dev', 'test'],
  args: {
    onClickForClose: fn(),
    categories: [
      {
        id: 'compute',
        label: 'Инфраструктура',
        list: [
          {
            ...LIST[0],
            moreButton: {
              label: 'Ещё сервисы',
              count: 8,
              href: '/products?platform=evolution&category=compute+%26+network',
            },
            items: LIST[0].items.map((item, index) => ({
              ...item,
              icon: [{ src: cloudUrl, alt: 'Облако' }, cloudUrl, MultiCloudSVG][index % 3],
              onClickElement: onLegacyCardClick,
            })),
          },
        ],
      },
    ],
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const more = canvas.getByTestId('catalog-more-products');
    await expect(more).toHaveTextContent('Ещё сервисы (8)');
    await expect(more).toHaveAttribute('href', '/products?platform=evolution&category=compute+%26+network');
    await expect(canvas.queryByTestId('card-products-4')).not.toBeInTheDocument();
    await expect(canvas.getByTestId('card-products-0').querySelector('img')).toHaveAttribute('src', cloudUrl);
    await expect(canvas.getByTestId('card-products-1').querySelector('img')).toHaveAttribute('src', cloudUrl);
    await expect(canvas.getByTestId('card-products-2').querySelector('svg')).toBeInTheDocument();
    await userEvent.click(canvas.getByTestId('card-products-0'));
    await expect(onLegacyCardClick).toHaveBeenCalledTimes(1);
    await expect(args.onClickForClose).toHaveBeenCalledTimes(1);
  },
};

export const TagTooltip: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [
      {
        ...CATEGORIES[0],
        list: [
          {
            ...LIST[0],
            maxLength: 1,
            items: [
              {
                ...LIST[0].items[0],
                tags: [{ text: 'Бесплатно', tip: 'Условия бесплатного использования' }],
              },
            ],
          },
        ],
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByText('Бесплатно'));
    const tooltip = await within(canvasElement.ownerDocument.body).findByRole('tooltip');
    await expect(tooltip).toHaveTextContent('Условия бесплатного использования');
    await userEvent.unhover(canvas.getByText('Бесплатно'));
  },
};

export const WithoutGroupAction: Story = {
  tags: ['dev', 'test'],
  args: {
    showFilter: false,
    categories: [
      { ...CATEGORIES[0], list: [{ ...LIST[0], title: 'Подробное описание сервисов', moreButton: undefined }] },
    ],
  },
  render: args => (
    <LayoutScope layoutType={LAYOUT_TYPE.Mobile}>
      <div style={{ width: 360 }}>
        <CatalogExample {...args} />
      </div>
    </LayoutScope>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', { name: 'Подробное описание сервисов' });
    await expect(heading).toBeVisible();
    await expect(canvas.queryByTestId('catalog-more-products')).not.toBeInTheDocument();
  },
};

export const PresentationalCard: Story = {
  tags: ['dev', 'test'],
  args: {
    onClickForClose: fn(),
    categories: [{ ...CATEGORIES[0], list: [{ ...LIST[0], items: [{ ...LIST[0].items[0], href: undefined }] }] }],
  },
  play: async ({ args, canvasElement }) => {
    const card = within(canvasElement).getByTestId('card-products-0');
    await expect(card).toHaveAttribute('tabindex', '-1');
    await userEvent.click(card);
    await expect(args.onClickForClose).not.toHaveBeenCalled();
  },
};

export const ExtraGroups: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [CATEGORIES[1]],
    selectedCategory: {
      ...CATEGORIES[1],
      list: [...CATEGORIES[1].list, LIST[2], { ...LIST[1], id: 'assistant', title: 'ИИ-помощник', moreButton: false }],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId(`${CATALOG_TEST_IDS.group}-marketplace`)).toBeVisible();
    await expect(canvas.getByTestId(`${CATALOG_TEST_IDS.group}-assistant`)).toBeVisible();
    await expect(canvas.queryByTestId('catalog-more-assistant')).not.toBeInTheDocument();
  },
};

export const SearchResults: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [CATEGORIES[1]],
    selectedCategory: { ...CATEGORIES[1], label: 'Результаты поиска' },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId(CATALOG_TEST_IDS.categoryTitle)).toHaveTextContent('Результаты поиска');
    await expect(canvas.queryByTestId(`${CATALOG_TEST_IDS.group}-marketplace`)).not.toBeInTheDocument();
    await expect(canvas.queryByTestId(`${CATALOG_TEST_IDS.group}-assistant`)).not.toBeInTheDocument();
  },
};

export const TagLimit: Story = {
  tags: ['dev', 'test'],
  args: {
    categories: [
      {
        ...CATEGORIES[0],
        list: [
          {
            ...LIST[0],
            items: [
              {
                ...LIST[0].items[0],
                tags: [
                  { text: 'Скрытый', hideInCatalog: true },
                  { text: 'Бесплатно' },
                  { text: 'Новинка' },
                  { text: 'Скоро в публичном доступе' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Бесплатно')).toBeVisible();
    await expect(canvas.getByText('Новинка')).toBeVisible();
    await expect(canvas.queryByText('Скрытый')).not.toBeInTheDocument();
    await expect(canvas.queryByText('Скоро в публичном доступе')).not.toBeInTheDocument();
  },
};
