import { PricePeriod, PriceSummary, type PriceSummaryProps } from '@ds/uikit-product-price-summary';
import { useEffect, useState } from 'react';

type PriceSummaryControlledProps = Omit<PriceSummaryProps, 'onPeriodChanged'> & {
  onPeriodChanged?(period: PricePeriod): void;
};

export function PriceSummaryControlled({ period: periodProp, onPeriodChanged, ...rest }: PriceSummaryControlledProps) {
  const [period, setPeriod] = useState(periodProp);

  useEffect(() => {
    setPeriod(periodProp);
  }, [periodProp]);

  return (
    <PriceSummary
      {...rest}
      period={period}
      onPeriodChanged={next => {
        setPeriod(next);
        onPeriodChanged?.(next);
      }}
    />
  );
}
