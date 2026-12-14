import { SegmentControl } from '@ds/segment-control';

import { TEST_IDS } from '../../../../constants';
import { priceSummaryLocale } from '../../../../locale';
import { PricePeriod } from '../../../../types';
import styles from './styles.module.scss';

const DEFAULT_PERIOD_OPTIONS: PricePeriod[] = [PricePeriod.Hour, PricePeriod.Month];

export type PeriodControlProps = {
  period: PricePeriod;
  periodOptions?: PricePeriod[];
  onPeriodChanged(period: PricePeriod): void;
};

export function PeriodControl({ period, onPeriodChanged, periodOptions = DEFAULT_PERIOD_OPTIONS }: PeriodControlProps) {
  const { t } = priceSummaryLocale.useTranslations();
  const labels: Record<PricePeriod, string> = {
    [PricePeriod.Year]: t('periodOptionYear'),
    [PricePeriod.Month]: t('periodOptionMonth'),
    [PricePeriod.Day]: t('periodOptionDay'),
    [PricePeriod.Hour]: t('periodOptionHour'),
    [PricePeriod.Minute]: t('periodOptionMinute'),
  };

  if (periodOptions.length < 2) {
    return null;
  }

  return (
    <div className={styles.period} data-test-id={TEST_IDS.periodControl}>
      <SegmentControl
        data-test-id={TEST_IDS.periodSegmentControl}
        size='s'
        items={periodOptions.map(value => ({ value, label: labels[value] }))}
        value={period}
        onChange={onPeriodChanged}
        aria-label={t('periodLabel')}
      />
    </div>
  );
}
