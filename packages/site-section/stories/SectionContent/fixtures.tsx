import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import {
  MEDIA_TYPE,
  MediaType,
  SectionContentButton,
  SectionContentListItem,
  SectionContentTab,
  SectionMediaContent,
} from '@ds/site-section';
import { ReactNode } from 'react';

import { LayoutScope, StoryTable } from '#storybook/components';

import styles from '../SectionBasic/styles.module.scss';
import { POSTER, VIDEO } from '../SectionMedia/fixtures';
import { TEST_IDS } from './testIds';

export const TITLE = 'Облачная инфраструктура';
export const DESCRIPTION = 'Виртуальные машины, сети и хранилища. Запуск сервисов за несколько минут.';

// `loading: 'eager'`: ленивое изображение за пределами экрана не попадёт в снимок VisualMatrix.
export const IMAGE: SectionMediaContent = {
  type: MEDIA_TYPE.Image,
  src: POSTER,
  alt: 'Панель управления облачной инфраструктурой',
  loading: 'eager',
};
export const VIDEO_MEDIA: SectionMediaContent = { type: MEDIA_TYPE.Video, ...VIDEO };

/** Медиа Playground'а по story-контролу `[Stories]: media.type`. */
export const MEDIA_BY_TYPE: Record<MediaType, SectionMediaContent> = {
  [MEDIA_TYPE.Image]: IMAGE,
  [MEDIA_TYPE.Video]: VIDEO_MEDIA,
};

export const BUTTON: SectionContentButton = { label: 'Подробнее', href: '#details' };

export const LIST_ITEMS: SectionContentListItem[] = [
  { title: 'Виртуальные машины', description: 'Конфигурации под любую нагрузку с оплатой по факту.' },
  { title: 'Объектное хранилище', description: 'S3-совместимое хранилище для бэкапов и статики.' },
  { title: 'Управляемые базы данных', description: 'PostgreSQL, MySQL и Redis с резервным копированием.' },
  // Описание — HTML из CMS: ссылка рендерится через `RichText`.
  { title: 'Сеть', description: 'Балансировщики, VPN и <a href="#network">частные сети</a>.' },
];

export const TAB_ITEMS: SectionContentTab[] = [
  {
    value: 'infrastructure',
    label: 'Создание инфраструктуры',
    media: IMAGE,
    'data-test-id': `${TEST_IDS.contentTabPrefix}-infrastructure`,
  },
  { value: 'data', label: 'Данные', media: VIDEO_MEDIA, 'data-test-id': `${TEST_IDS.contentTabPrefix}-data` },
  {
    value: 'ai',
    label: 'Искусственный интеллект',
    media: IMAGE,
    'data-test-id': `${TEST_IDS.contentTabPrefix}-ai`,
  },
];

const LAYOUT_CELLS: { layoutType: LayoutType; className: string }[] = [
  { layoutType: LAYOUT_TYPE.Desktop, className: styles.desktopCell },
  { layoutType: LAYOUT_TYPE.Tablet, className: styles.tabletCell },
  { layoutType: LAYOUT_TYPE.Mobile, className: styles.mobileCell },
];

export type MatrixRow = {
  label: string;
  /** Строка различается только на desktop (например, `mediaPosition`): на tablet и mobile не дублируется. */
  desktopOnly?: boolean;
  render(): ReactNode;
};

/**
 * VisualMatrix секции `SectionContent*`: таблица на раскладку, ширины ячеек — ширины фреймов Figma
 * (`device=desktop/tablet/mobile`), чтобы раскладка секции совпадала с макетом.
 */
export function LayoutMatrix({ rows }: { rows: MatrixRow[] }) {
  return (
    <div className={styles.matrix}>
      {LAYOUT_CELLS.map(({ layoutType, className }) => (
        <StoryTable
          key={layoutType}
          cellAlign='start'
          sectionTitle={`Composition × layoutType=${layoutType}`}
          firstColumnHeader='composition'
          columnHeaders={[layoutType]}
          rows={rows
            .filter(row => layoutType === LAYOUT_TYPE.Desktop || !row.desktopOnly)
            .map(({ label, render }) => ({
              variantLabel: label,
              cells: [
                <LayoutScope key={layoutType} layoutType={layoutType}>
                  <div className={className}>{render()}</div>
                </LayoutScope>,
              ],
            }))}
        />
      ))}
    </div>
  );
}
