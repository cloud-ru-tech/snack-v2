import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { ORIENTATION, SIZE, TabsSegmented, TabsSegmentedProps } from '@ds/site-tabs-segmented';
import cn from 'classnames';

import { CATALOG_TEST_IDS } from '../../constants';
import { siteSectionLocale } from '../../locale';
import styles from './styles.module.scss';

export type SectionCatalogFilterProps = Omit<TabsSegmentedProps, 'orientation' | 'size' | 'wrap'>;

export function SectionCatalogFilter({ className, ...props }: SectionCatalogFilterProps) {
  const { layoutType } = useAdaptiveLayout();
  const { t } = siteSectionLocale.useTranslations();
  const isDesktop = layoutType === LAYOUT_TYPE.Desktop || layoutType === LAYOUT_TYPE.DesktopSmall;

  return (
    <TabsSegmented
      {...props}
      className={cn(styles.filter, className)}
      orientation={isDesktop ? ORIENTATION.Vertical : ORIENTATION.Horizontal}
      size={SIZE.L}
      aria-label={props['aria-label'] ?? t('catalogCategories')}
      data-test-id={props['data-test-id'] ?? CATALOG_TEST_IDS.filter}
    />
  );
}
