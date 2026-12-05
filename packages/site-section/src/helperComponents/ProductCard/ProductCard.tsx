import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Card } from '@ds/card';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { TruncateString } from '@ds/truncate-string';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { MouseEvent, useCallback, useId } from 'react';

import { SectionProduct } from '../../components';
import { PRODUCTS_TEST_IDS, TEST_IDS } from '../../constants';
import { ProductIcon } from '../ProductIcon';
import styles from './styles.module.scss';

export type ProductCardProps = SectionProduct & {
  /** CSS-класс карточки. */
  className?: string;
};

const PRODUCT_THEME = { colorScheme: COLOR_SCHEME.Dark };

export function ProductCard({
  id,
  title,
  description,
  icon,
  href,
  target,
  onClick,
  disabled,
  className,
  ...rest
}: ProductCardProps) {
  const { layoutType } = useAdaptiveLayout();
  const isDesktop = layoutType === LAYOUT_TYPE.Desktop || layoutType === LAYOUT_TYPE.DesktopSmall;
  const descriptionId = useId();
  const interactive = Boolean(href || onClick);
  const element = onClick ? 'button' : 'article';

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
    <ChildThemeProvider value={PRODUCT_THEME} className={styles.theme}>
      <Card
        {...(href ? { as: 'a', href, target } : { as: element, type: onClick ? 'button' : undefined })}
        className={cn(styles.card, className)}
        radius='l'
        interactive={interactive}
        disabled={disabled}
        aria-disabled={disabled || undefined}
        aria-label={title}
        aria-describedby={description ? descriptionId : undefined}
        onClick={handleClick}
        data-description-collapsible={(isDesktop && interactive) || undefined}
        {...extractSupportProps(rest)}
        data-test-id={rest['data-test-id'] ?? `${PRODUCTS_TEST_IDS.card}-${id}`}
      >
        <div className={styles.body} data-layout-type={layoutType}>
          {icon && <ProductIcon icon={icon} />}
          <div className={styles.text}>
            <span className={styles.title} data-layout-type={layoutType}>
              <TruncateString
                data-test-id={TEST_IDS.productCardTitleTruncateString}
                text={title}
                maxLines={2}
                hideTooltip
              />
            </span>
            {description && (
              <div className={styles.descriptionWrapper}>
                <span id={descriptionId} className={styles.description} data-layout-type={layoutType}>
                  <TruncateString
                    data-test-id={TEST_IDS.productCardDescriptionTruncateString}
                    text={description}
                    maxLines={2}
                    hideTooltip
                  />
                </span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </ChildThemeProvider>
  );
}
