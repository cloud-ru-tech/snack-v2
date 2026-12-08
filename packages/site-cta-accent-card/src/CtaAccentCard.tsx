import { LayoutPresets, mergePresets, useLayoutDefaults } from '@ds/adaptive';
import { Card } from '@ds/card';
import { BACKGROUND_PREDEFINED_FILL } from '@ds/materials';
import { extractSupportProps, ValueOf, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { MouseEvent, ReactNode, useCallback } from 'react';

import { CTA_ACCENT_CARD_SIZE, TEST_IDS } from './constants';
import { ArrowLink } from './helperComponents/ArrowLink';
import styles from './styles.module.scss';

type CtaAccentCardLayoutDefaults = { size: ValueOf<typeof CTA_ACCENT_CARD_SIZE> };

export const CTA_ACCENT_CARD_LAYOUT_PRESETS: LayoutPresets<CtaAccentCardLayoutDefaults> = {
  desktopSmall: { size: CTA_ACCENT_CARD_SIZE.L },
  tablet: { size: CTA_ACCENT_CARD_SIZE.M },
  mobile: { size: CTA_ACCENT_CARD_SIZE.S },
};

export type CtaAccentCardProps = WithSupportProps<{
  /** Заголовок карточки. */
  title: string;
  /** Подпись над заголовком. Показывается только в размерах l и xl. */
  caption?: string;
  /** Крупное число или другой React-элемент вверху карточки. Показывается только в размерах l и xl. */
  value?: ReactNode;
  /** Короткий заголовок для размеров xs, s и m. Если не задан, используется title. */
  compactTitle?: string;
  /** Адрес страницы, на которую ведёт вся карточка. Без href карточка с onClick работает как кнопка. */
  href?: string;
  /** Где открыть ссылку. Например, _blank — в новой вкладке. */
  target?: string;
  /** Вызывается при клике по карточке. Переход по ссылке можно отменить через event.preventDefault(). */
  onClick?(event: MouseEvent<HTMLElement>): void;
  /** Запрещает переход по ссылке и вызов onClick. */
  disabled?: boolean;
  /** Базовый размер на desktop, по умолчанию xl. На остальных экранах используются layoutPresets: l для desktopSmall, m для tablet и s для mobile. */
  size?: ValueOf<typeof CTA_ACCENT_CARD_SIZE>;
  /** Размеры карточки для отдельных типов экрана. Пресет выбранного экрана имеет приоритет над size и стандартными настройками. */
  layoutPresets?: LayoutPresets<CtaAccentCardLayoutDefaults>;
  /** CSS-класс карточки. */
  className?: string;
}>;

export function CtaAccentCard({
  title,
  caption,
  value,
  compactTitle = title,
  href,
  target,
  onClick,
  disabled,
  className,
  size: sizeProp,
  layoutPresets,
  ...rest
}: CtaAccentCardProps) {
  const { size } = useLayoutDefaults<CtaAccentCardLayoutDefaults>(
    { size: CTA_ACCENT_CARD_SIZE.Xl },
    mergePresets(CTA_ACCENT_CARD_LAYOUT_PRESETS, layoutPresets),
    { size: sizeProp },
  );
  const expanded = size === CTA_ACCENT_CARD_SIZE.L || size === CTA_ACCENT_CARD_SIZE.Xl;
  const arrowSize = size === CTA_ACCENT_CARD_SIZE.Xs || size === CTA_ACCENT_CARD_SIZE.S ? 24 : 48;
  const element = onClick ? 'button' : 'article';
  const cardProps = href
    ? ({ as: 'a', href, target } as const)
    : ({ as: element, type: onClick ? 'button' : undefined } as const);

  const handleClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (disabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    },
    [disabled, onClick],
  );

  return (
    <Card
      {...cardProps}
      backgroundPredefined={BACKGROUND_PREDEFINED_FILL.Transparent}
      radius='l'
      data-size={size}
      className={cn(styles.card, className)}
      interactive={Boolean(href || onClick)}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      onClick={handleClick}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.root}
    >
      <div className={styles.body} data-size={size}>
        {expanded && value != null && <span className={styles.value}>{value}</span>}
        <div className={styles.text} data-size={size}>
          {expanded && caption && (
            <span className={styles.caption} data-size={size}>
              {caption}
            </span>
          )}
          <span className={styles.title} data-size={size}>
            {expanded ? title : compactTitle}
          </span>
        </div>
        <ArrowLink className={styles.arrow} size={arrowSize} />
      </div>
    </Card>
  );
}
