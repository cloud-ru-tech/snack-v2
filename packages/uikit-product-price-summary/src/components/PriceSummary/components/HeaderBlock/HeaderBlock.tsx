import { QuestionTooltipProps } from '@ds/tooltip';
import { SIZE, Typography, VARIANT } from '@ds/typography';

import { TEST_IDS } from '../../../../constants';
import { usePeriodFormat } from '../../../../hooks';
import { priceSummaryLocale } from '../../../../locale';
import { PeriodControl, PeriodControlProps } from '../PeriodControl';
import { SummaryTags, SummaryTagsProps } from '../SummaryTags';
import { SummaryTooltip } from '../SummaryTooltip';
import styles from './styles.module.scss';

const COST_BREAKDOWN_URL = 'https://cloud.ru/docs/billing/ug/index';

export type HeaderBlockProps = PeriodControlProps &
  SummaryTagsProps & {
    titleTooltip?: QuestionTooltipProps['tip'];
    showPeriod?: boolean;
  };

export function HeaderBlock({
  period,
  onPeriodChanged,
  periodOptions,
  titleTooltip,
  showPeriod = true,
  ...tags
}: HeaderBlockProps) {
  const { t } = priceSummaryLocale.useTranslations();
  const formatPeriod = usePeriodFormat();
  const singlePeriod = periodOptions?.length === 1 ? periodOptions[0] : undefined;
  const vatLabel = t('vat');
  const defaultTitleTooltip = (
    <div className={styles.costEstimateTooltip}>
      <div>{t('costEstimateTooltip')}</div>
      <div>{t('costEstimateTooltipBilling')}</div>
      <a className={styles.costEstimateTooltipLink} href={COST_BREAKDOWN_URL}>
        {t('costEstimateTooltipLink')}
      </a>
    </div>
  );

  return (
    <>
      <SummaryTags {...tags} />
      <div className={styles.heading}>
        <div className={styles.titleStack}>
          <div className={styles.title}>
            <Typography data-test-id={TEST_IDS.headerBlockCostEstimateTypography} variant={VARIANT.body} size={SIZE.m}>
              {t('costEstimate')}
            </Typography>
            <SummaryTooltip
              tip={titleTooltip ?? defaultTitleTooltip}
              label={t('costEstimate')}
              dataTestId={TEST_IDS.headerBlockCostEstimateTooltip}
            />
          </div>
          <Typography
            data-test-id={TEST_IDS.headerBlockVatTypography}
            variant={VARIANT.body}
            size={SIZE.m}
            className={styles.vat}
          >
            {showPeriod && singlePeriod ? `${formatPeriod(singlePeriod)}, ${vatLabel}` : vatLabel}
          </Typography>
        </div>
        {showPeriod && !singlePeriod && (
          <PeriodControl period={period} onPeriodChanged={onPeriodChanged} periodOptions={periodOptions} />
        )}
      </div>
    </>
  );
}
