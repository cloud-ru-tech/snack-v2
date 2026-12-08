import { BACKGROUND_PREDEFINED_FILL } from '@ds/materials';
import { BANNER_APPEARANCE, BannerTertiary, BannerTertiaryProps } from '@ds/site-banner';
import { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import { DESCRIPTION, ERID, PRIMARY_BUTTON, SAMPLE_IMAGE, TITLE } from '../fixtures';
import { TEST_IDS } from '../testIds';

type StoryProps = BannerTertiaryProps & {
  showMedia: boolean;
  showButton: boolean;
  showErid: boolean;
};

const meta: Meta<StoryProps> = {
  title: 'Site/Banner/BannerTertiary',
  component: BannerTertiary,
  parameters: { layout: 'fullscreen' },
  args: {
    title: TITLE,
    description: DESCRIPTION,
    appearance: BANNER_APPEARANCE.Decor,
    background: BACKGROUND_PREDEFINED_FILL.NeutralBackground,
    showMedia: true,
    showButton: true,
    showErid: true,
    'data-test-id': TEST_IDS.bannerTertiary.root,
  },
  argTypes: {
    background: { if: { arg: 'appearance', eq: BANNER_APPEARANCE.Decor } },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
    showMedia: { name: '[Stories]: showMedia', control: 'boolean' },
    showButton: { name: '[Stories]: showButton', control: 'boolean' },
    showErid: { name: '[Stories]: showErid', control: 'boolean' },
    img: { table: { disable: true } },
    button: { table: { disable: true } },
    erid: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

function PlaygroundRender({ showMedia, showButton, showErid, ...args }: StoryProps) {
  return (
    <DemoPage>
      <DemoPanel>
        <BannerTertiary
          {...args}
          img={showMedia ? (args.img ?? SAMPLE_IMAGE) : undefined}
          button={showButton ? (args.button ?? PRIMARY_BUTTON) : undefined}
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
    await expect(within(canvasElement).getByTestId(TEST_IDS.bannerTertiary.root)).toBeVisible();
  },
};
