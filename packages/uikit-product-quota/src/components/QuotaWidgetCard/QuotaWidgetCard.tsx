import { Button } from '@ds/button';
import { UpdateSVG } from '@ds/icons/interface/system';
import { InfoBlock } from '@ds/info-block';
import { ProgressBar } from '@ds/progress-bar';
import { SkeletonText } from '@ds/skeleton';
import { Tooltip } from '@ds/tooltip';
import { TruncateString } from '@ds/truncate-string';
import { Typography } from '@ds/typography';
import { WithSupportProps } from '@ds/utils';

import { TEST_IDS } from '../../constants';
import { quotaLocale } from '../../locale';
import { QuotaItem } from '../../types';
import { checkIsExceeded, formatNumber, getBinaryQuotaStatus, getPercent } from '../../utils';
import { QuotaTooltip } from './components/QuotaTooltip';
import styles from './styles.module.scss';

export type QuotaWidgetCardProps = WithSupportProps<{
  /** Отображаемая квота */
  quota: QuotaItem;
  /** Состояние «не удалось загрузить данные» (Figma: noData=true) */
  noData?: boolean;
  /** Состояние загрузки (Figma: loading=true) */
  loading?: boolean;
  /** Колбек кнопки «Обновить» в состоянии noData */
  onRefresh?: () => void;
}>;

const QUOTA_USAGE_PROGRESS = {
  HIGH: 90,
  MEDIUM: 70,
} as const;

function getProgressAppearance(percent: number) {
  if (percent >= QUOTA_USAGE_PROGRESS.HIGH) {
    return 'red';
  }
  if (percent >= QUOTA_USAGE_PROGRESS.MEDIUM) {
    return 'yellow';
  }
  // В Figma нижний порог собран с `appearance=primary` (#389f74) — это ошибка мастера,
  // дизайн правит её у себя. Здесь остаётся `green` (#41b954), как в предыдущих релизах.
  return 'green';
}

export function QuotaWidgetCard({ quota, noData = false, loading = false, onRefresh, ...props }: QuotaWidgetCardProps) {
  const { t } = quotaLocale.useTranslations();

  if (noData) {
    return (
      <div className={styles.card} data-no-data {...props}>
        <Typography
          data-test-id={TEST_IDS.quotaWidgetCardNoDataTitleTypography}
          variant='body'
          size='m'
          className={styles.noDataTitle}
        >
          {quota.name}
        </Typography>
        <InfoBlock
          data-test-id={TEST_IDS.quotaWidgetCardErrorButtonInfoBlock}
          size='s'
          align='vertical'
          content={t('errorText')}
          footer={
            onRefresh ? (
              <Button
                data-test-id={TEST_IDS.quotaWidgetCardErrorButton}
                view='simple'
                appearance='neutral'
                size='s'
                label={t('errorButton')}
                icon={<UpdateSVG size={16} />}
                iconPosition='after'
                onClick={onRefresh}
              />
            ) : undefined
          }
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className={styles.card} data-loading {...props}>
        <SkeletonText
          data-test-id={TEST_IDS.quotaWidgetCardSkeletonText}
          loading
          lines={1}
          variant='body'
          size='m'
          width='50%'
        />
        <SkeletonText data-test-id={TEST_IDS.quotaWidgetCardSkeletonText} loading lines={1} variant='body' size='m' />
        <SkeletonText data-test-id={TEST_IDS.quotaWidgetCardSkeletonText} loading lines={1} variant='body' size='l' />
      </div>
    );
  }

  if (quota.isBinary) {
    const status = getBinaryQuotaStatus(quota.limit);
    const content = (
      <div className={styles.card} data-binary {...props}>
        <Typography
          data-test-id={TEST_IDS.quotaWidgetCardTitleTypography}
          variant='body'
          size='m'
          className={styles.title}
        >
          <TruncateString data-test-id={TEST_IDS.quotaWidgetCardNameTruncateString} maxLines={2} text={quota.name} />
        </Typography>

        <span className={styles.binaryStatus} data-status={status}>
          {t(`binaryStatus.${status}`)}
        </span>
      </div>
    );

    if (status !== 'denied') {
      return content;
    }

    return (
      <Tooltip
        data-test-id={TEST_IDS.quotaWidgetCardTooltip}
        triggerClassName={styles.tooltip}
        hoverDelayOpen={500}
        tip={<QuotaTooltip quota={quota} />}
      >
        {content}
      </Tooltip>
    );
  }

  const percent = getPercent(quota);

  const rows = [
    {
      label: t('cardAvailable'),
      value: quota.limit,
    },
    {
      label: t('cardRemaining'),
      value: quota.remains,
    },
  ];

  return (
    <Tooltip
      data-test-id={TEST_IDS.quotaWidgetCardTooltip}
      triggerClassName={styles.tooltip}
      hoverDelayOpen={500}
      tip={<QuotaTooltip quota={quota} />}
    >
      <div className={styles.card} data-exhausted={checkIsExceeded(quota)} {...props}>
        <div className={styles.header}>
          <Typography
            data-test-id={TEST_IDS.quotaWidgetCardTitleTypography}
            variant='body'
            size='m'
            className={styles.title}
          >
            <TruncateString data-test-id={TEST_IDS.quotaWidgetCardNameTruncateString} maxLines={2} text={quota.name} />
          </Typography>

          <span className={styles.percent}>{Math.round(percent)}%</span>
        </div>

        <ProgressBar
          data-test-id={TEST_IDS.quotaWidgetCardProgressBarProgressBar}
          className={styles.progressBar}
          progress={percent}
          size='xs'
          appearance={getProgressAppearance(percent)}
        />

        <div className={styles.info}>
          {rows.map(row => (
            <div className={styles.row} key={row.label}>
              <span className={styles.label}>{row.label}</span>

              <span className={styles.value}>
                <span>{formatNumber(row.value)}</span>
                <span className={styles.unit}>{quota.unitDisplayName}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Tooltip>
  );
}
