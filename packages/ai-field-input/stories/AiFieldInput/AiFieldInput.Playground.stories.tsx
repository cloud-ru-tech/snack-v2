import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { AiFieldInput, AiFieldInputProps, SEND_STATE, SendState } from '@ds/ai-field-input';
import { FileRejection } from '@ds/dropzone';
import { DownloadSVG, PlusSVG, SettingsSVG } from '@ds/icons/interface/system';
import { EvolutionFoundationModelsSVG } from '@ds/icons/services';
import { Meta, StoryObj } from '@storybook/react';
import { useEffect } from 'react';
import { useArgs } from 'storybook/preview-api';
import { expect, fn, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import {
  Attachments,
  DemoBanner,
  FooterLeftActions,
  FooterRightActions,
  getSelectedModelLogo,
  MOBILE_MODEL_OPTIONS,
  MobileModelOptions,
  useStoryTexts,
} from '../fixtures';
import { TEST_IDS } from '../testIds';

type StoryProps = AiFieldInputProps & {
  showBanner: boolean;
  showAttachments: boolean;
  showFooterActions: boolean;
  showMobileModelOptionsControl: boolean;
  showModelButtonIconControl: boolean;
  showContextValueControl: boolean;
  mobileModelOptions?: MobileModelOptions;
  modelButtonIcon: keyof typeof MODEL_BUTTON_ICONS;
  showScrollButton: boolean;
  scrollIndicator: boolean;
  sendState?: SendState;
  contextValue: number;
  acceptFiles: boolean;
  filesDisabled: boolean;
  filesTitle?: string;
  filesDescription?: string;
  onFilesUpload(files: File[]): void;
  onFilesReject(rejections: FileRejection[]): void;
  onScrollButtonClick(): void;
};

const MODEL_BUTTON_ICONS = {
  selectedModelLogo: getSelectedModelLogo,
  foundationModels: <EvolutionFoundationModelsSVG />,
  settings: <SettingsSVG />,
  download: <DownloadSVG />,
  plus: <PlusSVG />,
};

const meta: Meta<StoryProps> = {
  title: 'AI/AiFieldInput',
  component: AiFieldInput,
  parameters: { layout: 'fullscreen' },
  args: {
    disabled: false,
    showBanner: true,
    showAttachments: true,
    showFooterActions: true,
    showMobileModelOptionsControl: false,
    showModelButtonIconControl: false,
    showContextValueControl: true,
    mobileModelOptions: MOBILE_MODEL_OPTIONS.ModelAndEffort,
    modelButtonIcon: 'selectedModelLogo',
    showScrollButton: true,
    scrollIndicator: true,
    contextValue: 15,
    acceptFiles: true,
    filesDisabled: false,
    onChange: fn(),
    onSend: fn(),
    onActionSelect: fn(),
    onFilesUpload: fn(),
    onFilesReject: fn(),
    onScrollButtonClick: fn(),
    'data-test-id': TEST_IDS.root,
  },
  argTypes: {
    value: { table: { disable: true } },
    defaultValue: { table: { disable: true } },
    banner: { table: { disable: true } },
    skills: { table: { disable: true } },
    mentions: { table: { disable: true } },
    attachments: { table: { disable: true } },
    files: { table: { disable: true } },
    onFilesUpload: { table: { disable: true } },
    onFilesReject: { table: { disable: true } },
    onScrollButtonClick: { table: { disable: true } },
    footerLeftActions: { table: { disable: true } },
    footerRightActions: { table: { disable: true } },
    scrollButton: { table: { disable: true } },
    send: { table: { disable: true } },
    inputRef: { table: { disable: true } },
    showBanner: { name: '[Stories]: showBanner', control: 'boolean' },
    showAttachments: { name: '[Stories]: showAttachments', control: 'boolean' },
    showFooterActions: { name: '[Stories]: showFooterActions', control: 'boolean' },
    showMobileModelOptionsControl: { table: { disable: true } },
    showModelButtonIconControl: { table: { disable: true } },
    showContextValueControl: { table: { disable: true } },
    mobileModelOptions: {
      name: '[Stories]: mobileModelOptions',
      control: 'select',
      options: Object.values(MOBILE_MODEL_OPTIONS),
      if: { arg: 'showMobileModelOptionsControl', eq: true },
    },
    modelButtonIcon: {
      name: '[Stories]: mobileModelButtonIcon',
      control: 'select',
      options: Object.keys(MODEL_BUTTON_ICONS),
      if: { arg: 'showModelButtonIconControl', eq: true },
    },
    showScrollButton: { name: '[Stories]: showScrollButton', control: 'boolean' },
    scrollIndicator: {
      name: '[Stories]: scrollIndicator',
      control: 'boolean',
      if: { arg: 'showScrollButton', eq: true },
    },
    sendState: { name: '[Stories]: sendState', control: 'select', options: Object.values(SEND_STATE) },
    contextValue: {
      name: '[Stories]: contextValue',
      control: { type: 'range', min: 0, max: 100, step: 1 },
      if: { arg: 'showContextValueControl', eq: true },
    },
    acceptFiles: { name: '[Stories]: acceptFiles', control: 'boolean' },
    filesDisabled: { name: '[Stories]: filesDisabled', control: 'boolean', if: { arg: 'acceptFiles', eq: true } },
    filesTitle: { name: '[Stories]: filesTitle', control: 'text', if: { arg: 'acceptFiles', eq: true } },
    filesDescription: { name: '[Stories]: filesDescription', control: 'text', if: { arg: 'acceptFiles', eq: true } },
  },
  render: function Render(
    {
      showBanner,
      showAttachments,
      showFooterActions,
      showMobileModelOptionsControl,
      showModelButtonIconControl,
      showContextValueControl,
      mobileModelOptions,
      modelButtonIcon,
      showScrollButton,
      scrollIndicator,
      sendState,
      contextValue,
      acceptFiles,
      filesDisabled,
      filesTitle,
      filesDescription,
      onFilesUpload,
      onFilesReject,
      onScrollButtonClick,
      ...args
    },
    { unmappedArgs },
  ) {
    const texts = useStoryTexts();
    const { layoutType } = useAdaptiveLayout();
    const isMobile = isMobileLayout(layoutType);
    const rawArgs = unmappedArgs as Partial<Pick<StoryProps, 'mobileModelOptions'>>;
    const mobileOptions = mobileModelOptions ?? rawArgs.mobileModelOptions ?? MOBILE_MODEL_OPTIONS.ModelAndEffort;
    const showMobileOptions = showFooterActions && isMobile;
    const showModelIcon = showMobileOptions && mobileOptions !== MOBILE_MODEL_OPTIONS.EffortOnly;
    const showContext = showFooterActions && !isMobile;
    const modelIcon = Object.hasOwn(MODEL_BUTTON_ICONS, modelButtonIcon)
      ? MODEL_BUTTON_ICONS[modelButtonIcon]
      : MODEL_BUTTON_ICONS.selectedModelLogo;
    const [, updateArgs] = useArgs<StoryProps>();
    const handleBannerClose = () => updateArgs({ showBanner: false });

    useEffect(() => {
      if (
        showMobileModelOptionsControl !== showMobileOptions ||
        showModelButtonIconControl !== showModelIcon ||
        showContextValueControl !== showContext
      ) {
        updateArgs({
          showMobileModelOptionsControl: showMobileOptions,
          showModelButtonIconControl: showModelIcon,
          showContextValueControl: showContext,
        });
      }
    }, [
      showMobileModelOptionsControl,
      showModelButtonIconControl,
      showContextValueControl,
      showMobileOptions,
      showModelIcon,
      showContext,
      updateArgs,
    ]);

    return (
      <DemoPage>
        <DemoPanel width='wide'>
          <AiFieldInput
            {...args}
            placeholder={args.placeholder ?? texts.placeholder}
            banner={showBanner ? <DemoBanner onClose={handleBannerClose} /> : undefined}
            skills={args.skills ?? texts.skills}
            mentions={args.mentions ?? texts.mentions}
            attachments={showAttachments ? <Attachments /> : undefined}
            footerLeftActions={
              showFooterActions ? (
                <FooterLeftActions mobileModelOptions={mobileOptions} modelIcon={modelIcon} />
              ) : undefined
            }
            footerRightActions={
              showFooterActions ? (
                <FooterRightActions contextValue={contextValue} showContext={showContext} />
              ) : undefined
            }
            scrollButton={showScrollButton ? { indicator: scrollIndicator, onClick: onScrollButtonClick } : undefined}
            send={sendState ? { state: sendState } : undefined}
            files={
              acceptFiles
                ? {
                    onFilesUpload,
                    onFilesReject,
                    disabled: filesDisabled,
                    title: filesTitle || undefined,
                    description: filesDescription || undefined,
                  }
                : undefined
            }
          />
        </DemoPanel>
      </DemoPage>
    );
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId(TEST_IDS.root)).toBeVisible();
    await expect(canvas.getByTestId(TEST_IDS.send)).toHaveAttribute('data-state', SEND_STATE.Disabled);
  },
};
