import { priceSummaryLocale } from '../locale';
import { PricePeriod } from '../types';

type PeriodLabelKey =
  'pricePeriodYear' | 'pricePeriodMonth' | 'pricePeriodDay' | 'pricePeriodHour' | 'pricePeriodMinute';

export function formatPeriodLabel(t: (key: PeriodLabelKey) => string, period: PricePeriod): string {
  switch (period) {
    case PricePeriod.Year:
      return t('pricePeriodYear');
    case PricePeriod.Month:
      return t('pricePeriodMonth');
    case PricePeriod.Day:
      return t('pricePeriodDay');
    case PricePeriod.Hour:
      return t('pricePeriodHour');
    case PricePeriod.Minute:
      return t('pricePeriodMinute');

    default:
      throw new Error('not reachable');
  }
}

export function usePeriodFormat() {
  const { t } = priceSummaryLocale.useTranslations();

  return function formatPeriod(period: PricePeriod): string {
    return formatPeriodLabel(t, period);
  };
}
