import { Hero, HERO_LAYOUT, HeroProps } from '@ds/site-hero';
import { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/preview-api';
import { expect, within } from 'storybook/test';

import { MEDIA, PRODUCT, PRODUCT_NAV_BAR, ProductTags } from './fixtures';
import { TEST_IDS } from './testIds';

type StoryArgs = HeroProps & {
  showBreadcrumbs: boolean;
  showPageActions: boolean;
  saved: boolean;
  showTags: boolean;
  showPrimaryAction: boolean;
  showSecondaryAction: boolean;
  showMedia: boolean;
  showNavBar: boolean;
};

const meta: Meta<StoryArgs> = {
  title: 'Site/Hero',
  component: Hero,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: {
    ...PRODUCT,
    layout: HERO_LAYOUT.Split,
    media: MEDIA,
    navBar: PRODUCT_NAV_BAR,
    showBreadcrumbs: true,
    showPageActions: true,
    saved: false,
    showTags: true,
    showPrimaryAction: true,
    showSecondaryAction: true,
    showMedia: true,
    showNavBar: true,
    'data-test-id': TEST_IDS.root,
  },
  argTypes: {
    layout: { control: 'radio', options: Object.values(HERO_LAYOUT) },
    tooltipPlacement: { if: { arg: 'tooltipText', truthy: true } },
    background: { control: 'text' },
    contentBackground: { control: 'text' },
    media: { control: 'object', if: { arg: 'layout', eq: HERO_LAYOUT.Split } },
    showMedia: {
      name: '[Stories] Показывать изображение',
      control: 'boolean',
      if: { arg: 'layout', eq: HERO_LAYOUT.Split },
    },
    showTags: { name: '[Stories] Показывать теги', control: 'boolean' },
    showBreadcrumbs: { name: '[Stories] Показывать хлебные крошки', control: 'boolean' },
    showPageActions: { name: '[Stories] Показывать кнопку закладки', control: 'boolean' },
    showPrimaryAction: { name: '[Stories] Показывать основное действие', control: 'boolean' },
    showSecondaryAction: { name: '[Stories] Показывать вторичное действие', control: 'boolean' },
    showNavBar: { name: '[Stories] Показывать навигацию', control: 'boolean' },
    breadcrumbs: { control: 'object', if: { arg: 'showBreadcrumbs' } },
    pageActions: { table: { disable: true } },
    saved: { name: 'pageActions.saved', control: 'boolean', if: { arg: 'showPageActions' } },
    primaryAction: { control: 'object', if: { arg: 'showPrimaryAction' } },
    secondaryAction: { control: 'object', if: { arg: 'showSecondaryAction' } },
    tags: { table: { disable: true } },
    navBar: { control: 'object', if: { arg: 'showNavBar' } },
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  render: function Render({
    layout,
    media,
    showMedia,
    showTags,
    showNavBar,
    showPrimaryAction,
    showSecondaryAction,
    showBreadcrumbs,
    showPageActions,
    saved,
    ...args
  }: StoryArgs) {
    const [, updateArgs] = useArgs<StoryArgs>();

    return (
      <Hero
        {...args}
        {...(layout === HERO_LAYOUT.Centered ? { layout } : { layout, media: showMedia ? media : undefined })}
        breadcrumbs={showBreadcrumbs ? args.breadcrumbs : undefined}
        pageActions={
          showPageActions ? { saved, onSavedChange: nextSaved => updateArgs({ saved: nextSaved }) } : undefined
        }
        primaryAction={showPrimaryAction ? args.primaryAction : undefined}
        secondaryAction={showSecondaryAction ? args.secondaryAction : undefined}
        tags={showTags && <ProductTags />}
        navBar={showNavBar ? args.navBar : undefined}
      />
    );
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(within(canvasElement).getByRole('heading', { level: 1 })).toBeVisible();
  },
};
