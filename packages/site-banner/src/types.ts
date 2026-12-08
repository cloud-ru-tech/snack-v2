import { BackgroundPredefinedFill } from '@ds/materials';
import { Appearance as PromoTagAppearance } from '@ds/promo-tag';
import { ValueOf, WithSupportProps } from '@ds/utils';
import { HTMLAttributeAnchorTarget, MouseEventHandler, ReactNode } from 'react';

import { BANNER_APPEARANCE, BANNER_TYPE } from './constants';

export type BannerAppearance = ValueOf<typeof BANNER_APPEARANCE>;

export type BannerType = ValueOf<typeof BANNER_TYPE>;

/** Кнопка баннера. Вид, цвет и размер задаёт баннер. */
export type BannerButton = WithSupportProps<{
  /** Текст кнопки. */
  label: string;
  /** Относительная ссылка или адрес с протоколом http, https, mailto, tel. Без ссылки кнопке нужен onClick. */
  href?: string;
  /**
   * Где открыть ссылку. По умолчанию `_self`. При `target='_blank'` добавляется `rel='noopener noreferrer'`.
   */
  target?: HTMLAttributeAnchorTarget;
  /** Обработчик клика. */
  onClick?: MouseEventHandler<HTMLElement>;
}>;

/** Тег баннера (данные из CMS). */
export type BannerTag = {
  /** Текст тега. Можно опустить, если задана подсказка. */
  label?: string;
  /** Цвет тега. По умолчанию `neutral`. */
  appearance?: Exclude<PromoTagAppearance, 'primary'>;
  /** Содержимое подсказки. Кнопка «?» доступна и без подписи. */
  tip?: ReactNode;
};

/** Тег «Реклама». */
export type BannerErid = {
  /** Содержимое подсказки (рекламодатель, erid). */
  tip: ReactNode;
};

/** Пропсы, общие для всех баннеров. */
export type BannerCommonProps = WithSupportProps<{
  /** HTML-атрибут `id` корня. */
  id?: string;
  /** Заголовок. Допускает текст и строчную HTML-разметку, например `strong`, `em`, `a` и `br`. */
  title: string;
  /** Описание. Допускает HTML-разметку из CMS. */
  description?: string;
  /** Ссылка на изображение. Без него блок медиа не отображается. */
  img?: string;
  /** Оформление. */
  appearance?: BannerAppearance;
  /** Подложка. Действует только при `appearance='decor'`. */
  background?: BackgroundPredefinedFill;
  /** Тег «Реклама» с подсказкой в правом верхнем углу. */
  erid?: BannerErid;
  /** CSS-класс корня. */
  className?: string;
}>;
