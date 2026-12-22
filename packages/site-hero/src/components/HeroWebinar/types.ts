import type { BreadcrumbsProps } from '@ds/breadcrumbs';
import type { VideoPlayerProps } from '@ds/site-media';
import type { WithSupportProps } from '@ds/utils';

import { HeroPageActionOptions } from '../../types';

export type WebinarSpeaker = {
  /** Имя и фамилия спикера. */
  name: string;
  /** Должность и компания. */
  description?: string;
  /** URL фотографии. При отсутствии фотографии аватар показывает инициалы. */
  photo?: string;
};

// eslint-disable-next-line @typescript-eslint/consistent-type-definitions -- Для пересечения типов генератор README выводит два варианта pageActions вместо одного.
export interface WebinarPageActionOptions extends HeroPageActionOptions {
  /** Адрес вебинара для меню «Поделиться». По умолчанию используется адрес текущей страницы. */
  shareUrl?: string;
}

export type HeroWebinarProps = WithSupportProps<{
  /** Заголовок страницы вебинара. */
  title: string;
  /** Анонс, опубликованная запись или завершённый вебинар без записи. */
  status: 'announce' | 'record' | 'noRecord';
  /** Дата и время в формате для показа участнику. */
  dateLabel?: string;
  /** Дата начала в ISO 8601 с часовым поясом. В анонсе включает обратный отсчёт. */
  startAt?: string;
  /** Подпись формата мероприятия. */
  formatLabel?: string;
  /** Подпись продолжительности вебинара. */
  durationLabel?: string;
  /** Число участников, зарегистрированных на вебинар. */
  registeredCount?: number;
  /** Управляемое состояние регистрации участника. */
  registered?: boolean;
  /** Обложка вебинара. Для записи можно также задать video.poster. */
  poster?: string;
  /** Источник записи и настройки SiteVideo. */
  video?: VideoPlayerProps;
  /** Вызывается при первом запуске записи для текущего источника. */
  onPlay?(): void;
  /** Стартовая позиция записи MP4 или HLS в секундах. */
  startTime?: number;
  /** Спикеры вебинара. */
  speakers?: WebinarSpeaker[];
  /** Путь к странице вебинара. */
  breadcrumbs?: BreadcrumbsProps['items'];
  /** Ссылки на разделы страницы. */
  navigation?: { label: string; href: string }[];
  /** Настройки кнопок «Поделиться» и «Добавить в закладки». */
  pageActions?: WebinarPageActionOptions;
  /** Основная ссылка анонса. Ведёт на страницу регистрации или к форме по якорю. */
  registrationLink?: { href: string; label: string };
  /** ID формы на странице. Показывает ссылку на регистрацию в анонсе или на материалы завершённого вебинара. */
  formId?: string;
  /** Добавляет мероприятие в календарь участника. */
  onAddToCalendar?(): void;
  /**
   * Показывать компактную панель после прокрутки секции. По умолчанию true.
   * @default true
   */
  sticky?: boolean;
  /**
   * Показывать декоративный паттерн на фоне. По умолчанию true.
   * @default true
   */
  showStageGrid?: boolean;
  /** Якорь секции. */
  id?: string;
  /** CSS-класс секции. */
  className?: string;
}>;
