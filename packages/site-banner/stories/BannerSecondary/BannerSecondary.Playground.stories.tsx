import { BACKGROUND_PREDEFINED_FILL } from '@ds/materials';
import { BANNER_APPEARANCE, BannerSecondary, BannerSecondaryProps } from '@ds/site-banner';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import { DESCRIPTION, ERID, PRIMARY_BUTTON, SAMPLE_IMAGE, SECONDARY_BUTTON, TITLE } from '../fixtures';
import { TEST_IDS } from '../testIds';

type StoryProps = BannerSecondaryProps & {
  showMedia: boolean;
  showButtons: boolean;
  showButtonSecondary: boolean;
  showErid: boolean;
};

const meta: Meta<StoryProps> = {
  title: 'Site/Banner/BannerSecondary',
  component: BannerSecondary,
  parameters: { layout: 'fullscreen' },
  args: {
    title: TITLE,
    description: DESCRIPTION,
    appearance: BANNER_APPEARANCE.Decor,
    background: BACKGROUND_PREDEFINED_FILL.NeutralBackground,
    showMedia: true,
    showButtons: true,
    showButtonSecondary: true,
    showErid: true,
    'data-test-id': TEST_IDS.bannerSecondary.root,
  },
  argTypes: {
    background: { if: { arg: 'appearance', eq: BANNER_APPEARANCE.Decor } },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
    showMedia: { name: '[Stories]: showMedia', control: 'boolean' },
    showButtons: { name: '[Stories]: showButtons', control: 'boolean' },
    showButtonSecondary: {
      name: '[Stories]: showButtonSecondary',
      control: 'boolean',
      if: { arg: 'showButtons', eq: true },
    },
    showErid: { name: '[Stories]: showErid', control: 'boolean' },
    img: { table: { disable: true } },
    buttons: { table: { disable: true } },
    erid: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

function PlaygroundRender({ showMedia, showButtons, showButtonSecondary, showErid, ...args }: StoryProps) {
  const [primary, secondary] = args.buttons ?? [PRIMARY_BUTTON, SECONDARY_BUTTON];

  return (
    <DemoPage>
      <DemoPanel width='fluid'>
        <BannerSecondary
          {...args}
          img={showMedia ? (args.img ?? SAMPLE_IMAGE) : undefined}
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
    await expect(within(canvasElement).getByTestId(TEST_IDS.bannerSecondary.root)).toBeVisible();
  },
};
