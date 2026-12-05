import { useAdaptiveLayout } from '@ds/adaptive';
import { Card } from '@ds/card';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';

import { SectionProductsFeatured } from '../../components';
import { PRODUCTS_TEST_IDS } from '../../constants';
import { getNestedHeadingTag } from '../../utils';
import { ProductIcon } from '../ProductIcon';
import styles from './styles.module.scss';

export type ProductFeaturedCardProps = SectionProductsFeatured & {
  /** CSS-класс карточки. */
  className?: string;
  /** HTML-тег заголовка продукта. По умолчанию h3. */
  titleTag?: ReturnType<typeof getNestedHeadingTag>;
};

const PRODUCT_THEME = { colorScheme: COLOR_SCHEME.Dark };

export function ProductFeaturedCard({
  title,
  description,
  icon,
  href,
  target,
  content,
  contentTitle,
  className,
  titleTag: TitleTag = 'h3',
  ...rest
}: ProductFeaturedCardProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <ChildThemeProvider value={PRODUCT_THEME} className={styles.theme}>
      <Card
        as='article'
        radius='l'
        interactive={false}
        className={cn(styles.card, className)}
        {...extractSupportProps(rest)}
        data-test-id={rest['data-test-id'] ?? PRODUCTS_TEST_IDS.featured}
      >
        <div className={styles.body} data-layout-type={layoutType}>
          <div className={styles.header} data-layout-type={layoutType}>
            <div className={styles.titleRow}>
              {icon && <ProductIcon icon={icon} />}
              <TitleTag className={styles.title} data-layout-type={layoutType}>
                {href ? (
                  <a
                    href={href}
                    target={target}
                    rel={target === '_blank' ? 'noopener noreferrer' : undefined}
                    className={styles.link}
                  >
                    {title}
                  </a>
                ) : (
                  title
                )}
              </TitleTag>
            </div>
            {description && (
              <p className={styles.description} data-layout-type={layoutType}>
                {description}
              </p>
            )}
          </div>
          {content != null && (
            <div className={styles.details}>
              {contentTitle != null && <p className={styles.caption}>{contentTitle}</p>}
              <div className={styles.content}>{content}</div>
            </div>
          )}
        </div>
      </Card>
    </ChildThemeProvider>
  );
}
