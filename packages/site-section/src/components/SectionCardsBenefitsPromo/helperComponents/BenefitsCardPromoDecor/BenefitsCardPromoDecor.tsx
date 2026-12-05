import { useAdaptiveLayout } from '@ds/adaptive';
import { SiteImage } from '@ds/site-media';
import { RichText } from '@ds/site-rich-text';
import { isIconDecorative, renderIcon } from '@ds/site-utils';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { KeyboardEvent, MouseEvent, useCallback, useId } from 'react';

import { BENEFITS_PROMO_TEST_IDS as TEST_IDS } from '../../constants';
import type { SectionCardsBenefitsPromoProps } from '../../SectionCardsBenefitsPromo';
import { SectionCardsBenefitsPromoItem } from '../../types';
import { ICON_SIZE_BY_LAYOUT } from './constants';
import styles from './styles.module.scss';

export type BenefitsCardPromoDecorProps = SectionCardsBenefitsPromoItem & {
  /** HTML-тег заголовка карточки. */
  titleTag: NonNullable<SectionCardsBenefitsPromoProps['itemTitleTag']>;
};

export function BenefitsCardPromoDecor({
  icon,
  title,
  description,
  background,
  link,
  onClick,
  disabled,
  className,
  titleTag: TitleTag,
  ...rest
}: BenefitsCardPromoDecorProps) {
  const { layoutType } = useAdaptiveLayout();

  const titleId = useId();
  const descriptionId = useId();

  // React 18 передаёт inert в SSR-разметку как строковый HTML-атрибут.
  const descriptionAttributes = disabled ? { inert: 'inert', 'aria-hidden': true } : undefined;
  const isButton = Boolean(onClick && !link);
  const isInteractive = Boolean(link || onClick);
  const handleClick = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (disabled) {
        event.preventDefault();
        return;
      }

      onClick?.(event);
    },
    [disabled, onClick],
  );

  const handleDescriptionClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      event.stopPropagation();
      if (disabled) {
        event.preventDefault();
      }
    },
    [disabled],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (isButton && event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        event.currentTarget.click();
      }
    },
    [isButton],
  );

  return (
    <div
      className={cn(styles.card, className)}
      data-layout-type={layoutType}
      data-disabled={disabled || undefined}
      data-interactive={isInteractive || undefined}
      role={isButton ? 'button' : 'group'}
      tabIndex={isButton && !disabled ? 0 : undefined}
      aria-disabled={disabled || undefined}
      aria-labelledby={titleId}
      aria-describedby={(isButton || disabled) && description ? descriptionId : undefined}
      onClick={link && !disabled ? undefined : handleClick}
      onKeyDown={handleKeyDown}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.card}
    >
      <div
        className={styles.pattern}
        data-custom={Boolean(background) || undefined}
        data-test-id={TEST_IDS.background}
        aria-hidden
      >
        {background && (
          <SiteImage
            data-test-id={TEST_IDS.backgroundImage}
            src={background}
            alt=''
            className={styles.backgroundImage}
          />
        )}
      </div>
      <div className={styles.stateLayer} aria-hidden />
      <div
        className={styles.icon}
        data-layout-type={layoutType}
        data-test-id={TEST_IDS.icon}
        aria-hidden={isIconDecorative(icon) || undefined}
      >
        {renderIcon(icon, ICON_SIZE_BY_LAYOUT[layoutType], { className: styles.artwork, resizeElement: true })}
      </div>
      <TitleTag className={styles.title} data-layout-type={layoutType} data-test-id={TEST_IDS.cardTitle}>
        {link && !disabled ? (
          <a
            id={titleId}
            href={link}
            className={styles.link}
            onClick={onClick}
            aria-describedby={description ? descriptionId : undefined}
            data-test-id={TEST_IDS.cardLink}
          >
            {title}
          </a>
        ) : (
          <span id={titleId}>{title}</span>
        )}
      </TitleTag>
      {description && (
        <div
          className={styles.descriptionReveal}
          data-layout-type={layoutType}
          data-test-id={TEST_IDS.descriptionReveal}
        >
          <div
            className={styles.descriptionClip}
            tabIndex={isInteractive && !disabled ? undefined : -1}
            data-test-id={TEST_IDS.descriptionScroll}
          >
            <div
              id={descriptionId}
              {...descriptionAttributes}
              className={styles.description}
              data-layout-type={layoutType}
              role='presentation'
              onClick={handleDescriptionClick}
              data-test-id={TEST_IDS.description}
            >
              {link && !disabled && (
                <a href={link} onClick={onClick} className={styles.descriptionLink} tabIndex={-1} aria-hidden>
                  {title}
                </a>
              )}
              <RichText
                data-test-id={TEST_IDS.descriptionContent}
                content={description}
                className={styles.descriptionContent}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
