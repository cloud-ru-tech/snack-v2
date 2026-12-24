import { useAdaptiveLayout } from '@ds/adaptive';
import { Card } from '@ds/card';
import { BACKGROUND_PREDEFINED_FILL } from '@ds/materials';
import { PromoTag } from '@ds/promo-tag';
import { RichText } from '@ds/site-rich-text';
import { isIconDecorative, renderIcon } from '@ds/site-utils';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { KeyboardEvent, MouseEvent } from 'react';

import { APPEARANCE, LEADING, TEST_IDS } from '../../constants';
import { FeatureTags } from '../../helperComponents';
import { Appearance, CardFeatureIcon, CardFeaturePromoTag, CardFeatureTag } from '../../types';
import { ICON_SIZE_BY_LAYOUT } from './constants';
import styles from './styles.module.scss';

type CardFeatureBaseProps = WithSupportProps<{
  /** Заголовок карточки. */
  title: string;
  /** HTML-тег заголовка карточки. По умолчанию span. */
  titleTag?: 'span' | 'h3';
  /** Описание под заголовком. Поддерживает обычный текст и HTML со ссылками и списками. */
  description?: string;
  /** Метка в правом верхнем углу карточки: подпись и оформление PromoTag размера s. Без tag метки нет. */
  tag?: CardFeaturePromoTag;
  /** Теги карточки. Отображаются первые два с непустой подписью. При наличии tag список размещается под описанием. */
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

export type CardFeatureContentProps = CardFeatureIconProps | CardFeatureNumberProps | CardFeatureWithoutLeadingProps;

export type CardFeatureProps = CardFeatureContentProps & {
  /** Фон карточки: filled — заливка в цветах текущей темы, plain — без фона и внутренних отступов. По умолчанию filled. */
  appearance?: Appearance;
  /** Размещает список tags под текстом. В карточке plain и при наличии угловой метки tag список всегда под текстом. */
  inlineTags?: boolean;
};

export function CardFeature({
  title,
  titleTag: TitleTag = 'span',
  description,
  icon,
  tag,
  tags,
  href,
  target,
  onClick,
  disabled,
  inlineTags = false,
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
  const hasTag = Boolean(tag?.label);
  const tagsBelowText = inlineTags || appearance === APPEARANCE.Plain || hasTag;
  const hasCornerTag = hasTag || (!tagsBelowText && hasVisibleTags);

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
    <div className={styles.root} data-tagged-leading={(hasTag && hasLeading) || undefined}>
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
        {...extractSupportProps(rest)}
        data-test-id={rest['data-test-id'] ?? TEST_IDS.root}
      >
        <div
          className={styles.content}
          data-layout-type={layoutType}
          data-appearance={appearance}
          data-with-tags={hasCornerTag || undefined}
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
              aria-hidden={isIconDecorative(icon) || undefined}
            >
              {renderIcon(icon, ICON_SIZE_BY_LAYOUT[layoutType], { className: styles.iconElement })}
            </span>
          )}
          <div className={styles.body}>
            <div className={styles.text} data-layout-type={layoutType}>
              <TitleTag className={styles.title} data-layout-type={layoutType} data-test-id={TEST_IDS.title}>
                {title}
              </TitleTag>
              {description && (
                <RichText
                  data-test-id={TEST_IDS.description}
                  content={description}
                  className={styles.description}
                  data-layout-type={layoutType}
                />
              )}
            </div>
            {tagsBelowText && <FeatureTags tags={tags} inline decorative={inlineTags && leading === LEADING.None} />}
          </div>
        </div>
        {!tagsBelowText && <FeatureTags tags={tags} />}
      </Card>
      {hasTag && (
        <PromoTag data-test-id={TEST_IDS.promoTag} roleAppearance='decor' {...tag} size='s' className={styles.tag} />
      )}
    </div>
  );
}
