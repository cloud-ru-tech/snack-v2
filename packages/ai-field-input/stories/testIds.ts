import { TEST_IDS as COMPONENT_TEST_IDS } from '../src/constants';

export const TEST_IDS = COMPONENT_TEST_IDS;

/**
 * Id плитки `AiAttachment` и её кнопок — те же, что в `TEST_IDS` пакета `@ds/ai-attachment`.
 * Пакет сюда не импортируется: файл читают спеки Playwright, а они не загружают стили пакета.
 */
export const ATTACHMENT_TEST_IDS = {
  root: 'ai-attachment',
  remove: 'ai-attachment__remove',
  retry: 'ai-attachment__retry',
} as const;

export const SENT_COUNT_TEST_ID = 'ai-field-input-sent-count';
export const PLUS_SELECTED_TEST_ID = 'ai-field-input-plus-selected';
