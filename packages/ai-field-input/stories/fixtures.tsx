import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { AiAttachment, ATTACHMENT_TYPE } from '@ds/ai-attachment';
import { AiFieldBanner, VARIANT } from '@ds/ai-field-banner';
import {
  ACTION_LIST_ITEM_TYPE,
  AiFieldInputActionListItem,
  AiFieldInputContextButton,
  AiFieldInputEffortButton,
  AiFieldInputFooterMenuItem,
  AiFieldInputModelButton,
  AiFieldInputModelSheet,
  AiFieldInputPlusButton,
  AiFieldInputSearchPlaceholder,
  AiFieldInputSettingsButton,
  AiFieldInputValue,
  AiFieldInputVoiceButton,
  SEARCH_TRIGGER,
  TEST_IDS,
  useAiFieldInputActions,
} from '@ds/ai-field-input';
import { PlaceholderSVG } from '@ds/icons/interface/system';
import { ClaudeSonnetLogo, GigaChatLogo } from '@ds/icons/logos';
import { EvolutionFoundationModelsSVG } from '@ds/icons/services';
import { ValueOf } from '@ds/utils';
import { ReactNode, useEffect, useState } from 'react';

import { aiFieldInputStoriesLocale } from './locale';

// `fireEvent` копирует только собственные свойства. У `DataTransfer` поля `types` и `files` объявлены в прототипе.
function exposeTransferFields(dataTransfer: DataTransfer): DataTransfer {
  Object.defineProperty(dataTransfer, 'types', { value: dataTransfer.types });
  Object.defineProperty(dataTransfer, 'files', { value: dataTransfer.files });
  return dataTransfer;
}

export function filesTransfer(files: File[]): DataTransfer {
  const dataTransfer = new DataTransfer();
  files.forEach(file => dataTransfer.items.add(file));
  return exposeTransferFields(dataTransfer);
}

export function textTransfer(text: string): DataTransfer {
  const dataTransfer = new DataTransfer();
  dataTransfer.setData('text/plain', text);
  return exposeTransferFields(dataTransfer);
}

type StoryModel = AiFieldInputFooterMenuItem & { logo?: ReactNode };

export function getSelectedModelLogo(model?: StoryModel) {
  return model?.logo ?? <EvolutionFoundationModelsSVG />;
}

type StoryTexts = {
  placeholder: string;
  disabledPlaceholder: string;
  error: string;
  errorLength: string;
  errorLong: string;
  slashPlaceholder: string;
  searchPlaceholder: AiFieldInputSearchPlaceholder;
  valueText: AiFieldInputValue;
  valueTextAndSkill: AiFieldInputValue;
  valueSkill: AiFieldInputValue;
  valueSecret: AiFieldInputValue;
  valueSecretMultiline: AiFieldInputValue;
  skills: AiFieldInputActionListItem[];
  mentions: AiFieldInputActionListItem[];
  back: string;
  command(index: number): string;
  modelName: string;
  modelNameLong: string;
  effortLevel: string;
  menus: {
    plus: AiFieldInputFooterMenuItem[];
    settings: AiFieldInputFooterMenuItem[];
    models: StoryModel[];
    efforts: AiFieldInputFooterMenuItem[];
  };
  tooltips: { plus: string; settings: string; model: string; effort: string; context: string; voice: string };
  banner: { content: string; action: string };
  sentMessages(count: number): string;
  files: {
    sshPlaceholder: string;
    sshDropTitle: string;
    sshDropDescription: string;
    attachFile: string;
    chatPlaceholder: string;
    chatDropDescription: string;
    rejected(names: string): string;
  };
};

const MODELS: StoryModel[] = [
  ...[
    'GigaChat 2 Max',
    'GigaChat 2 Pro',
    'GigaChat 2 Lite',
    'GigaChat Max',
    'GigaChat Pro',
    'GigaChat Lite',
    'GigaChat Vision',
    'GigaChat Embeddings',
  ].map(label => ({ id: label, label, logo: <GigaChatLogo /> })),
  ...['Claude Sonnet', 'Claude Opus'].map(label => ({ id: label, label, logo: <ClaudeSonnetLogo /> })),
  { id: 'demo-model', label: 'Demo Model' },
];

/** Демо-тексты stories на текущем языке Storybook (переключатель языка в тулбаре). */
export function useStoryTexts(): StoryTexts {
  const { t } = aiFieldInputStoriesLocale.useTranslations();

  return {
    placeholder: t('placeholder'),
    disabledPlaceholder: t('disabledPlaceholder'),
    error: t('error'),
    errorLength: t('errorLength'),
    errorLong: t('errorLong'),
    slashPlaceholder: t('slashPlaceholder'),
    searchPlaceholder: { skill: t('searchSkill'), mention: t('searchMention') },
    valueText: [{ type: 'text', text: t('longText') }],
    valueTextAndSkill: [
      { type: 'text', text: t('reportStart') },
      { type: 'skill', id: 'summarize', label: 'summarize' },
      { type: 'text', text: ` ${t('reportParams')}${t('reportMiddle')}` },
      { type: 'mention', id: 'team', label: t('team') },
    ],
    valueSkill: [{ type: 'skill', id: 'summarize', label: 'summarize', paramsPlaceholder: '' }],
    valueSecret: [{ type: 'text', text: 'sk-demo-4f9a2c7e1b' }],
    valueSecretMultiline: [
      {
        type: 'text',
        text: '-----BEGIN DEMO SSH KEY-----\nc2stZGVtby1rZXktbGluZS0x\nc2stZGVtby1rZXktbGluZS0y\n-----END DEMO SSH KEY-----',
      },
    ],
    skills: [
      { id: 'summarize', label: 'summarize', caption: t('summarizeCaption'), shortcut: '⌘ S', paramsPlaceholder: '' },
      {
        id: 'translate',
        label: 'translate',
        caption: t('translateCaption'),
        shortcut: '⌘ T',
        paramsPlaceholder: t('translateParams'),
      },
      { id: 'review', label: 'review', caption: t('reviewCaption') },
      {
        id: 'agents',
        label: t('agents'),
        caption: '3',
        type: ACTION_LIST_ITEM_TYPE.DrillDown,
        items: [
          { id: 'hermes', label: t('agentHermes') },
          { id: 'analyst', label: t('agentAnalyst') },
          { id: 'reviewer', label: t('agentReviewer') },
        ],
      },
    ],
    mentions: [
      { id: 'team', label: t('team'), caption: t('teamCaption') },
      { id: 'docs', label: t('docs'), caption: t('docsCaption') },
    ],
    back: t('back'),
    command: index => t('command', { index }),
    modelName: 'GigaChat 2 Max',
    modelNameLong: t('modelNameLong'),
    effortLevel: t('effortLevel'),
    menus: {
      plus: [
        { id: 'files', label: t('plusFiles'), description: t('plusFilesCaption') },
        { id: 'skills', label: t('plusSkills'), description: t('plusSkillsCaption'), drillDown: true },
        { id: 'connectors', label: t('plusConnectors'), description: t('plusConnectorsCaption'), drillDown: true },
      ],
      settings: [
        { id: 'chat', label: t('settingsChat'), description: t('settingsChatCaption') },
        { id: 'memory', label: t('settingsMemory'), description: t('settingsMemoryCaption') },
        { id: 'instructions', label: t('settingsInstructions'), description: t('settingsInstructionsCaption') },
      ],
      models: MODELS,
      efforts: [
        { id: 'low', label: t('effortLow') },
        { id: 'medium', label: t('effortMedium') },
        { id: 'high', label: t('effortLevel') },
        { id: 'max', label: t('effortMax') },
      ],
    },
    tooltips: {
      plus: t('tooltipPlus'),
      settings: t('tooltipSettings'),
      model: t('tooltipModel'),
      effort: t('tooltipEffort'),
      context: t('tooltipContext'),
      voice: t('tooltipVoice'),
    },
    banner: { content: t('bannerContent'), action: t('bannerAction') },
    sentMessages: count => t('sentMessages', { count }),
    files: {
      sshPlaceholder: t('sshPlaceholder'),
      sshDropTitle: t('sshDropTitle'),
      sshDropDescription: t('sshDropDescription'),
      attachFile: t('attachFile'),
      chatPlaceholder: t('chatPlaceholder'),
      chatDropDescription: t('chatDropDescription'),
      rejected: names => t('rejectedFiles', { names }),
    },
  };
}

export const MOBILE_MODEL_OPTIONS = {
  ModelAndEffort: 'modelAndEffort',
  ModelOnly: 'modelOnly',
  EffortOnly: 'effortOnly',
} as const;

export type MobileModelOptions = ValueOf<typeof MOBILE_MODEL_OPTIONS>;

type FooterLeftActionsProps = {
  onPlusSelect?(id: string): void;
  onSettingsSelect?(id: string): void;
  mobileModelOptions?: MobileModelOptions;
  modelIcon?: ReactNode | ((model?: StoryModel) => ReactNode);
  /** Поиск в списке моделей. */
  modelSearchable?: boolean;
};

export function FooterLeftActions({
  onPlusSelect,
  onSettingsSelect,
  mobileModelOptions,
  modelIcon,
  modelSearchable,
}: FooterLeftActionsProps) {
  const { menus, tooltips } = useStoryTexts();
  const { models } = menus;
  const { openActionList, openFilePicker } = useAiFieldInputActions();
  const { layoutType } = useAdaptiveLayout();
  const [modelId, setModelId] = useState(models[0].id);
  const [effortId, setEffortId] = useState('high');
  const [modelSheetOpen, setModelSheetOpen] = useState(false);

  const mobileOptions = isMobileLayout(layoutType) ? mobileModelOptions : undefined;
  const showModelSheet = mobileOptions === MOBILE_MODEL_OPTIONS.ModelAndEffort;
  const selectedModel = models.find(item => item.id === modelId);
  const modelButtonIcon = typeof modelIcon === 'function' ? modelIcon(selectedModel) : modelIcon;
  const modelLabel = selectedModel?.label ?? modelId;
  const effortLabel = menus.efforts.find(item => item.id === effortId)?.label ?? effortId;

  useEffect(() => {
    if (!showModelSheet) setModelSheetOpen(false);
  }, [showModelSheet]);

  const handlePlusSelect = (id: string) => {
    // Без `files` у поля ничего не делает.
    if (id === 'files') openFilePicker();
    if (id === 'skills') openActionList(SEARCH_TRIGGER.Skill);
    if (id === 'connectors') openActionList(SEARCH_TRIGGER.Mention);
    onPlusSelect?.(id);
  };

  const openModelSheet = () => setModelSheetOpen(true);
  const closeModelSheet = () => setModelSheetOpen(false);

  return (
    <>
      <AiFieldInputPlusButton
        items={menus.plus}
        tooltip={{ content: tooltips.plus, shortcut: '⌘ /' }}
        onSelect={handlePlusSelect}
      />
      {!mobileOptions && (
        <AiFieldInputSettingsButton
          items={menus.settings}
          tooltip={{ content: tooltips.settings }}
          onSelect={onSettingsSelect}
        />
      )}
      {mobileOptions !== MOBILE_MODEL_OPTIONS.EffortOnly && (
        <AiFieldInputModelButton
          key={mobileOptions}
          label={modelLabel}
          icon={mobileOptions ? modelButtonIcon : undefined}
          items={showModelSheet ? undefined : models}
          searchable={modelSearchable}
          tooltip={showModelSheet ? undefined : { content: tooltips.model, shortcut: '⌘ /' }}
          aria-expanded={showModelSheet ? modelSheetOpen : undefined}
          onClick={showModelSheet ? openModelSheet : undefined}
          onSelect={setModelId}
        />
      )}
      {showModelSheet && (
        <AiFieldInputModelSheet
          data-test-id={TEST_IDS.modelSheet}
          open={modelSheetOpen}
          onClose={closeModelSheet}
          models={models}
          modelId={modelId}
          onModelSelect={setModelId}
          efforts={menus.efforts}
          effortId={effortId}
          onEffortSelect={setEffortId}
        />
      )}
      {(!mobileOptions || mobileOptions === MOBILE_MODEL_OPTIONS.EffortOnly) && (
        <AiFieldInputEffortButton
          key={mobileOptions}
          label={effortLabel}
          items={menus.efforts}
          tooltip={{ content: tooltips.effort, shortcut: '⌘ /' }}
          onSelect={setEffortId}
        />
      )}
    </>
  );
}

export function FooterRightActions({
  contextValue = 15,
  showContext = true,
}: {
  contextValue?: number;
  showContext?: boolean;
}) {
  const { tooltips } = useStoryTexts();

  return (
    <>
      {showContext && (
        <AiFieldInputContextButton value={contextValue} tooltip={{ content: tooltips.context, shortcut: '⌘ /' }} />
      )}
      <AiFieldInputVoiceButton tooltip={{ content: tooltips.voice }} />
    </>
  );
}

export function Attachments({ count = 10 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <AiAttachment key={index} type={ATTACHMENT_TYPE.File} fileName={`document-${index + 1}.pdf`} tooltip='PDF' />
      ))}
    </>
  );
}

type DemoBannerProps = {
  onClose?(): void;
};

export function DemoBanner({ onClose }: DemoBannerProps) {
  const { banner } = useStoryTexts();

  return (
    <AiFieldBanner
      variant={VARIANT.Information}
      icon={<PlaceholderSVG />}
      content={banner.content}
      actionLabel={banner.action}
      onClose={onClose}
    />
  );
}
