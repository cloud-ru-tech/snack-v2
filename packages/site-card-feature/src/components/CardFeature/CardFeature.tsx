import { useAdaptiveLayout } from '@ds/adaptive';
import { Card } from '@ds/card';
import { BACKGROUND_PREDEFINED_FILL } from '@ds/materials';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { KeyboardEvent, MouseEvent } from 'react';

import { APPEARANCE, LEADING, TEST_IDS } from '../../constants';
import { FeatureTags } from '../../helperComponents';
import { Appearance, CardFeatureIcon, CardFeatureTag } from '../../types';
import { ICON_SIZE_BY_LAYOUT } from './constants';
import styles from './styles.module.scss';
import { isFeatureIconDecorative, renderFeatureIcon } from './utils';

type CardFeatureBaseProps = WithSupportProps<{
  /** Заголовок карточки. */
  title: string;
  /** Описание под заголовком. */
  description?: string;
  /** Теги карточки. Отображаются первые два элемента с непустой подписью. */
  tags?: CardFeatureTag[];
  /** Адрес страницы, на которую ведёт вся карточка. Без href карточка с onClick работает как кнопка. */
  href?: string;
  /** Где открыть ссылку. Например, _blank — в новой вкладке. */
  target?: string;
  /** Вызывается при клике по карточке. Переход по ссылке можно отменить через event.preventDefault(). */
  onClick?(event: MouseEvent<HTMLDivElement | HTMLAnchorElement>): void;
  /** Запрещает переход по ссылке и вызов onClick. */
  disabled?: boolean;
  /** CSS-класс карточки. */
  className?: string;
  /** Фон карточки: filled — заливка в цветах текущей темы, plain — без фона и внутренних отступов. По умолчанию filled. */
  appearance?: Appearance;
}>;

type CardFeatureIconProps = CardFeatureBaseProps & {
  /** Содержимое над заголовком: icon — иконка, number — число, none — ничего. По умолчанию icon. */
  leading?: typeof LEADING.Icon;
  /** Иконка над заголовком: React-элемент, компонент иконки, адрес изображения или объект с src и alt. */
  icon?: CardFeatureIcon;
  /** Показывает переданную иконку при leading='icon'. По умолчанию true. */
  showIcon?: boolean;
  number?: never;
};

type CardFeatureNumberProps = CardFeatureBaseProps & {
  leading: typeof LEADING.Number;
  /** Число над заголовком. Обязательно при leading='number'. */
  number: number;
  icon?: never;
  showIcon?: never;
};

type CardFeatureWithoutLeadingProps = CardFeatureBaseProps & {
  leading: typeof LEADING.None;
  icon?: never;
  showIcon?: never;
  number?: never;
};

export type CardFeatureProps = CardFeatureIconProps | CardFeatureNumberProps | CardFeatureWithoutLeadingProps;

export function CardFeature({
  title,
  description,
  icon,
  tags,
  href,
  target,
  onClick,
  disabled,
  showIcon = true,
  className,
  appearance = APPEARANCE.Filled,
  leading = LEADING.Icon,
  number,
  ...rest
}: CardFeatureProps) {
  const { layoutType } = useAdaptiveLayout();
  const interactive = Boolean(href || onClick);
  const hasVisibleTags = tags?.some(tag => Boolean(tag.label));
  const hasLeading = leading === LEADING.Number || (leading === LEADING.Icon && showIcon && Boolean(icon));

  const handleClick = (event: MouseEvent<HTMLDivElement | HTMLAnchorElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }

    if (!interactive) {
      return;
    }

    onClick?.(event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement | HTMLAnchorElement>) => {
    if (
      !href &&
      onClick &&
      !disabled &&
      event.target === event.currentTarget &&
      (event.key === 'Enter' || event.key === ' ')
    ) {
      event.preventDefault();
      event.currentTarget.click();
    }
  };

  return (
    <div className={styles.root}>
      <Card
        {...(href ? { as: 'a', href, target } : { as: 'div', role: onClick ? 'button' : undefined })}
        className={cn(styles.card, className)}
        data-layout-type={layoutType}
        data-appearance={appearance}
        data-leading={leading}
        radius='l'
        backgroundPredefined={appearance === APPEARANCE.Plain ? BACKGROUND_PREDEFINED_FILL.Transparent : undefined}
        interactive={interactive}
        disabled={disabled}
        aria-disabled={disabled || undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        data-test-id={TEST_IDS.root}
        {...extractSupportProps(rest)}
      >
        <div
          className={styles.content}
          data-layout-type={layoutType}
          data-appearance={appearance}
          data-with-tags={hasVisibleTags || undefined}
          data-with-leading={hasLeading || undefined}
        >
          {leading === LEADING.Number && number != null && (
            <span className={styles.number} data-layout-type={layoutType}>
              {number}
            </span>
          )}
          {leading === LEADING.Icon && showIcon && icon && (
            <span
              className={styles.icon}
              data-layout-type={layoutType}
              aria-hidden={isFeatureIconDecorative(icon) || undefined}
            >
              {renderFeatureIcon(icon, ICON_SIZE_BY_LAYOUT[layoutType], styles.iconElement)}
            </span>
          )}
          <span className={styles.text} data-layout-type={layoutType}>
            <span className={styles.title} data-layout-type={layoutType} data-test-id={TEST_IDS.title}>
              {title}
            </span>
            {description && (
              <span className={styles.description} data-layout-type={layoutType}>
                {description}
              </span>
            )}
          </span>
          {appearance === APPEARANCE.Plain && <FeatureTags tags={tags} inline />}
        </div>
        {appearance === APPEARANCE.Filled && <FeatureTags tags={tags} />}
      </Card>
    </div>
  );
}
