import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { Scroll } from '@ds/scroll';

import { TEST_IDS } from '../../constants';
import { QuotaWidgetPropsBase } from '../../types';
import { Grid } from './components/Grid';
import { QuotaError } from './components/QuotaError';
import styles from './styles.module.scss';

type QuotaCardsGridProps = Pick<
  QuotaWidgetPropsBase,
  'quotas' | 'disableSorting' | 'loading' | 'error' | 'onRefresh' | 'skeletonRowCount'
> & {
  isAccordion?: boolean;
};

export function QuotaCardsGrid({
  quotas,
  loading,
  error,
  onRefresh,
  disableSorting = false,
  isAccordion = false,
  skeletonRowCount,
}: QuotaCardsGridProps) {
  // На мобилке в панели квот снимаем фикс-cap высоты (`max-height`), карточки
  // скроллятся телом листа. Для аккордеона (`QuotaWidgetMini`) это НЕ применяем — у него свой cap.
  const isMobile = isMobileLayout(useAdaptiveLayout().layoutType);

  const wrapperAttributes = {
    className: styles.wrapper,
    'data-accordion': isAccordion,
    'data-mobile': isMobile && !isAccordion,
  };

  const gridProps = {
    quotas,
    loading,
    disableSorting,
    isAccordion,
    skeletonRowCount,
  };

  if (error) {
    return (
      <div {...wrapperAttributes}>
        <QuotaError onRefresh={onRefresh} />
      </div>
    );
  }

  return (
    <Scroll data-test-id={TEST_IDS.quotaCardsGridScroll} {...wrapperAttributes} size='s'>
      <Grid {...gridProps} />
    </Scroll>
  );
}
