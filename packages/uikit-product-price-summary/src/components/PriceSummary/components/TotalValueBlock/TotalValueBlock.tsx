import { Link } from '@ds/link';
import { Tooltip } from '@ds/tooltip';
import { SIZE, Typography, VARIANT, WEIGHT } from '@ds/typography';
import { ReactNode } from 'react';

import { APPEARANCE_STATE, TEST_IDS } from '../../../../constants';
import { formatCurrency, formatCurrencyValue } from '../../../../helpers';
import { priceSummaryLocale } from '../../../../locale';
import { AppearanceState, PriceDeltaDetails, TotalSumType, TotalValueRange } from '../../../../types';
import { getAppearanceIcon } from '../../../../utils';
import styles from './styles.module.scss';

export type TotalValueBlockProps = {
  /** Итоговая стоимость или диапазон. */
  value?: number | TotalValueRange;
  /** Текст под итогом для масштаба. */
  scalingHint?: string;
  /** Изменение итоговой суммы. */
  valueDelta?: PriceDeltaDetails;
  /** Вид префикса итоговой суммы. */
  totalSumType?: TotalSumType;
  hint?: string;
  hintAppearance?: AppearanceState;
  showHintTooltip?: boolean;
  hintTooltipText?: ReactNode;
  hintLink?: {
    href?: string;
    text: string;
  };
  showHintLink?: boolean;
};

function getTotalSumPrefix(totalSumType: TotalSumType, fromPrefix: string, toPrefix: string) {
  if (totalSumType === 'from') {
    return `${fromPrefix} `;
  }

  if (totalSumType === 'to') {
    return `${toPrefix} `;
  }

  return '';
}

function isTotalValueRange(value: TotalValueBlockProps['value']): value is TotalValueRange {
  return typeof value === 'object' && value !== null;
}

function formatTotalValueRange(value: TotalValueRange) {
  return `${formatCurrencyValue(value.min)} — ${formatCurrencyValue(value.max)} ₽`;
}

function formatTotalValue(
  value: TotalValueBlockProps['value'],
  totalSumType: TotalSumType,
  fromPrefix: string,
  toPrefix: string,
) {
  if (isTotalValueRange(value)) {
    return formatTotalValueRange(value);
  }

  if (value === undefined) {
    return '—';
  }

  return `${getTotalSumPrefix(totalSumType, fromPrefix, toPrefix)}${formatCurrency(value)}`;
}

export function TotalValueBlock({
  value,
  scalingHint,
  totalSumType = 'equal',
  hint,
  hintAppearance = APPEARANCE_STATE.Default,
  showHintTooltip,
  hintTooltipText,
  hintLink,
  showHintLink,
  valueDelta,
}: TotalValueBlockProps) {
  const { t } = priceSummaryLocale.useTranslations();
  const totalValue = formatTotalValue(value, totalSumType, t('totalSumFromPrefix'), t('totalSumToPrefix'));
  const displayedValueDelta =
    scalingHint ?? (valueDelta && `${t(`${valueDelta.type}Price`)} ${formatCurrency(valueDelta.value)}`);
  const hasHintTooltip = Boolean(showHintTooltip && hintTooltipText);
  const hintContent = (
    <>
      {hintAppearance !== APPEARANCE_STATE.Default && getAppearanceIcon(hintAppearance, styles.hintIcon)}
      <Typography data-test-id={TEST_IDS.totalValueBlockTypography} variant={VARIANT.body} size={SIZE.m}>
        {hint}
      </Typography>
    </>
  );

  return (
    <div className={styles.content} data-appearance={hintAppearance}>
      <Typography
        data-test-id={TEST_IDS.totalValueBlockTypography}
        variant={VARIANT.headline}
        size={SIZE.s}
        weight={WEIGHT.thin}
        className={isTotalValueRange(value) ? styles.rangeValue : undefined}
      >
        {totalValue}
      </Typography>

      {displayedValueDelta && (
        <Typography
          data-test-id={TEST_IDS.totalValueBlockValueDeltaTypography}
          variant={VARIANT.body}
          size={SIZE.s}
          className={styles.valueDelta}
        >
          {displayedValueDelta}
        </Typography>
      )}

      {hint &&
        (hasHintTooltip ? (
          <Tooltip
            data-test-id={TEST_IDS.totalValueBlockHintTooltipTextTooltip}
            tip={hintTooltipText}
            placement='left-start'
            trigger='hoverAndFocus'
            disableSpanWrapper
          >
            <button type='button' className={styles.hint} data-appearance={hintAppearance}>
              {hintContent}
            </button>
          </Tooltip>
        ) : (
          <div className={styles.hint} data-appearance={hintAppearance}>
            {hintContent}
          </div>
        ))}
      {showHintLink && (
        <Link
          data-test-id={TEST_IDS.totalValueBlockLink}
          href={hintLink?.href}
          label={hintLink?.text}
          className={styles.link}
        />
      )}
    </div>
  );
}
