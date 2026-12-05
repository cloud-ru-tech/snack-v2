import { Link, ROLE_APPEARANCE } from '@ds/link';
import { Tooltip } from '@ds/tooltip';
import { SIZE, Typography, VARIANT, WEIGHT } from '@ds/typography';
import { ReactNode } from 'react';

import { APPEARANCE_STATE, TEST_IDS } from '../../../../constants';
import { formatCurrency } from '../../../../helpers';
import { priceSummaryLocale } from '../../../../locale';
import { AppearanceState, PriceDeltaDetails, TotalSumType } from '../../../../types';
import { getAppearanceIcon } from '../../../../utils';
import styles from './styles.module.scss';

export type TotalValueBlockProps = {
  value?: number;
  valueDelta?: PriceDeltaDetails;
  totalSumType?: TotalSumType;
  hint?: string;
  hintAppearance?: AppearanceState;
  showHintTooltip?: boolean;
  hintTooltipText?: ReactNode;
  hintLink?: {
    href?: string;
    label: string;
  };
  showHintLink?: boolean;
};

export function TotalValueBlock({
  value,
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

  const totalSumPrefix = totalSumType === 'from' ? `${t('totalSumFromPrefix')} ` : '';

  return (
    <div className={styles.content} data-appearance={hintAppearance}>
      <Typography
        data-test-id={TEST_IDS.totalValueBlockTypography}
        variant={VARIANT.headline}
        size={SIZE.s}
        weight={WEIGHT.thin}
      >
        {value !== undefined
          ? `${totalSumPrefix}${formatCurrency(Number(value))}`
          : (t as (key: string) => string)('notAvailable')}
      </Typography>

      {valueDelta && (
        <Typography
          data-test-id={TEST_IDS.totalValueBlockValueDeltaTypography}
          variant={VARIANT.body}
          size={SIZE.s}
          className={styles.valueDelta}
        >
          {`${t(`${valueDelta.type}Price`)} ${formatCurrency(valueDelta.value)}`}
        </Typography>
      )}

      <Tooltip
        data-test-id={TEST_IDS.totalValueBlockHintTooltipTextTooltip}
        open={showHintTooltip && hintTooltipText ? undefined : false}
        tip={hintTooltipText}
        placement='left-start'
      >
        {hint && (
          <div className={styles.hint} data-appearance={hintAppearance}>
            {getAppearanceIcon(hintAppearance, styles.hintIcon)}
            <Typography data-test-id={TEST_IDS.totalValueBlockTypography} variant={VARIANT.body} size={SIZE.s}>
              {hint}
            </Typography>
          </div>
        )}
      </Tooltip>
      {showHintLink && (
        <Link
          data-test-id={TEST_IDS.totalValueBlockLink}
          roleAppearance={ROLE_APPEARANCE.OnAccent}
          appearance='neutral'
          href={hintLink?.href}
          label={hintLink?.label}
          className={styles.link}
        />
      )}
    </div>
  );
}
