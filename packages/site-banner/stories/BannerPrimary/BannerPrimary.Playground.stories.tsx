import { BACKGROUND_PREDEFINED_FILL } from '@ds/materials';
import { BANNER_APPEARANCE, BannerPrimary, BannerPrimaryProps } from '@ds/site-banner';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import { DESCRIPTION, ERID, PRIMARY_BUTTON, SAMPLE_IMAGE, SECONDARY_BUTTON, TAGS, TITLE } from '../fixtures';
import { TEST_IDS } from '../testIds';

type StoryProps = BannerPrimaryProps & {
  showMedia: boolean;
  showTags: boolean;
  showButtons: boolean;
  showButtonSecondary: boolean;
  showErid: boolean;
};

const meta: Meta<StoryProps> = {
  title: 'Site/Banner/BannerPrimary',
  component: BannerPrimary,
  parameters: { layout: 'fullscreen' },
  args: {
    title: TITLE,
    description: DESCRIPTION,
    appearance: BANNER_APPEARANCE.Decor,
    background: BACKGROUND_PREDEFINED_FILL.NeutralBackground,
    showMedia: true,
    showTags: true,
    showButtons: true,
    showButtonSecondary: true,
    showErid: true,
    'data-test-id': TEST_IDS.bannerPrimary.root,
  },
  argTypes: {
    background: { if: { arg: 'appearance', eq: BANNER_APPEARANCE.Decor } },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
    showMedia: { name: '[Stories]: showMedia', control: 'boolean' },
    showTags: { name: '[Stories]: showTags', control: 'boolean' },
    showButtons: { name: '[Stories]: showButtons', control: 'boolean' },
    showButtonSecondary: {
      name: '[Stories]: showButtonSecondary',
      control: 'boolean',
      if: { arg: 'showButtons', eq: true },
    },
    showErid: { name: '[Stories]: showErid', control: 'boolean' },
    img: { table: { disable: true } },
    tags: { table: { disable: true } },
    buttons: { table: { disable: true } },
    erid: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

function PlaygroundRender({ showMedia, showTags, showButtons, showButtonSecondary, showErid, ...args }: StoryProps) {
  const [primary, secondary] = args.buttons ?? [PRIMARY_BUTTON, SECONDARY_BUTTON];

  return (
    <DemoPage>
      <DemoPanel width='fluid'>
        <BannerPrimary
          {...args}
          img={showMedia ? (args.img ?? SAMPLE_IMAGE) : undefined}
          tags={showTags ? (args.tags ?? TAGS) : undefined}
          buttons={showButtons && primary ? [primary, showButtonSecondary ? secondary : undefined] : undefined}
          erid={showErid ? (args.erid ?? ERID) : undefined}
        />
      </DemoPanel>
    </DemoPage>
  );
}

export const Playground: Story = {
  tags: ['dev', 'test'],
  render: args => <PlaygroundRender {...args} />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId(TEST_IDS.bannerPrimary.root)).toBeVisible();
  },
};
