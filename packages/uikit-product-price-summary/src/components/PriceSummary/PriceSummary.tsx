import { Divider } from '@ds/divider';
import { Link, LinkProps } from '@ds/link';
import { BACKGROUND_PREDEFINED_FILL, backgroundPredefinedFillToAcrylic } from '@ds/materials';
import { Scroll } from '@ds/scroll';
import { QuestionTooltipProps } from '@ds/tooltip';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode, useMemo } from 'react';

import { TEST_IDS } from '../../constants';
import { getInvoiceCoverage, hasFreeTierLimit, splitInvoiceByAvailability } from '../../helpers';
import { priceSummaryLocale } from '../../locale';
import { CalculatePriceData, DiscountDetails, InvoiceDetails, PriceChangeDetails } from '../../types';
import { ContentBlock, ContentBlockProps } from '../ContentBlock';
import { DiscountBlock } from './components/DiscountBlock';
import { HeaderBlock, HeaderBlockProps } from './components/HeaderBlock';
import { InvoiceBlock } from './components/InvoiceBlock';
import { PriceDetailsBlock } from './components/PriceChangeBlock';
import { TotalValueBlock, TotalValueBlockProps } from './components/TotalValueBlock';
import styles from './styles.module.scss';

export type PriceSummaryProps = WithSupportProps<
  TotalValueBlockProps &
    Omit<HeaderBlockProps, 'coveredByGrants' | 'showPeriod'> &
    ContentBlockProps & {
      /** Входные позиции с оплатой за время. */
      invoice?: InvoiceDetails[];
      /** Входные позиции с оплатой за объём. */
      usageInvoice?: InvoiceDetails[];
      /** Детали расчёта для сопоставления доступности и покрытия SKU. */
      calculatePriceData?: CalculatePriceData;
      /** Начальное состояние секции оплаты за время. */
      invoiceExpandedDefault?: boolean;
      /** Начальное состояние секции оплаты за объём. */
      usageExpandedDefault?: boolean;
      /** Подсказка к блоку оплаты за время. */
      invoiceTooltip?: QuestionTooltipProps['tip'];
      /** Подсказка к блоку оплаты за объём. */
      usageTooltip?: QuestionTooltipProps['tip'];
      /** Применённые скидки. */
      discount?: DiscountDetails;
      /** Базовая стоимость до изменения конфигурации. */
      basePrice?: number;
      /** Подпись базовой стоимости. */
      basePriceLabel?: string;
      /** Изменение стоимости относительно исходной конфигурации. */
      priceChange?: PriceChangeDetails;
      /** Дополнительный контент в конце блока оплаты за объём. */
      usageFooter?: ReactNode;
      /** Ссылка на описание тарифов и цен. */
      docsLink?: { href?: LinkProps['href']; text?: string };
      /** Дополнительный класс корневого контейнера. */
      className?: string;
    }
>;

export function PriceSummary({
  value,
  totalSumType,
  hint,
  period,
  onPeriodChanged,
  periodOptions,
  promoBadge,
  freeTier,
  onFreeTierClick,
  titleTooltip,
  loading,
  dataError,
  onRetry,
  discount,
  basePrice,
  basePriceLabel,
  priceChange,
  invoice,
  usageInvoice,
  calculatePriceData,
  invoiceExpandedDefault = true,
  usageExpandedDefault = false,
  invoiceTooltip,
  usageTooltip,
  usageFooter,
  docsLink,
  className,
  hintAppearance,
  showHintTooltip = false,
  hintTooltipText,
  hintLink,
  showHintLink,
  valueDelta,
  scalingHint,
  ...rest
}: PriceSummaryProps) {
  const { t } = priceSummaryLocale.useTranslations();
  const { appearance, level } = backgroundPredefinedFillToAcrylic(BACKGROUND_PREDEFINED_FILL.NeutralBackground1Level);

  const timeDetails = useMemo(
    () => splitInvoiceByAvailability(invoice, calculatePriceData),
    [invoice, calculatePriceData],
  );
  const usageDetails = useMemo(
    () => splitInvoiceByAvailability(usageInvoice, calculatePriceData),
    [usageInvoice, calculatePriceData],
  );
  const availableInvoice = useMemo(
    () => [...(timeDetails.invoice ?? []), ...(usageDetails.invoice ?? [])],
    [timeDetails, usageDetails],
  );

  const summaryCoverage = useMemo(() => getInvoiceCoverage(availableInvoice), [availableInvoice]);
  const hasTime = Boolean(timeDetails.invoice?.length || timeDetails.unavailableItems?.length);
  const hasUsage = Boolean(usageDetails.invoice?.length || usageDetails.unavailableItems?.length);
  const isReady = !loading && !dataError;
  const showTimeSummary = hasTime || (!hasUsage && (value !== undefined || !isReady));
  const hasBreakdown = Boolean(
    showTimeSummary && (basePrice !== undefined || priceChange || discount?.discounts.length),
  );
  const visibleFreeTier = useMemo(
    () => freeTier || availableInvoice.some(details => details.items.some(hasFreeTierLimit)),
    [freeTier, availableInvoice],
  );
  const hideInnerCoverage = !calculatePriceData || summaryCoverage !== undefined;
  const hasHeader = showTimeSummary || hasUsage;
  const hasBody = Boolean(hasTime || hasUsage || docsLink?.href);

  return (
    <div
      className={cn(styles.priceSummary, className)}
      data-acrylic-appearance={appearance}
      data-acrylic-level={level}
      {...extractSupportProps(rest)}
    >
      <span className={styles.acrylic} aria-hidden data-acrylic-background />
      {hasHeader && (
        <div className={styles.pinned} role='region' aria-label={t('costEstimate')}>
          <HeaderBlock
            period={period}
            onPeriodChanged={onPeriodChanged}
            periodOptions={periodOptions}
            promoBadge={promoBadge}
            freeTier={visibleFreeTier}
            onFreeTierClick={onFreeTierClick}
            coveredByGrants={isReady ? summaryCoverage : undefined}
            titleTooltip={titleTooltip}
            showPeriod={showTimeSummary}
          />
          {(showTimeSummary || !isReady) && (
            <ContentBlock loading={loading} dataError={dataError} onRetry={onRetry}>
              <div className={styles.totalContent}>
                <TotalValueBlock
                  value={value}
                  totalSumType={totalSumType}
                  hint={hint ?? (hasUsage ? t('excludingUsage') : undefined)}
                  hintAppearance={hintAppearance}
                  showHintTooltip={showHintTooltip}
                  hintTooltipText={hintTooltipText}
                  hintLink={hintLink}
                  showHintLink={showHintLink}
                  valueDelta={valueDelta}
                  scalingHint={scalingHint}
                />
                {isReady && hasBreakdown && (
                  <div className={styles.breakdown}>
                    <PriceDetailsBlock
                      basePrice={basePrice}
                      basePriceLabel={basePriceLabel}
                      priceChange={priceChange}
                    />
                    {discount && <DiscountBlock value={discount} />}
                  </div>
                )}
              </div>
            </ContentBlock>
          )}
        </div>
      )}
      {isReady && hasBody && (
        <Scroll className={styles.scrollArea} overflow={{ x: 'hidden' }} data-test-id={TEST_IDS.scroll}>
          <div className={styles.scrollContent}>
            {hasTime && (
              <InvoiceBlock
                invoice={timeDetails.invoice}
                unavailableItems={timeDetails.unavailableItems}
                invoiceExpandedDefault={invoiceExpandedDefault}
                title={t('timePayment')}
                tooltip={invoiceTooltip ?? t('timePaymentTooltip')}
                hideCoverage={hideInnerCoverage}
              />
            )}
            {hasTime && hasUsage && (
              <div className={styles.divider}>
                <Divider data-test-id={TEST_IDS.divider} />
              </div>
            )}
            {hasUsage && (
              <InvoiceBlock
                invoice={usageDetails.invoice}
                unavailableItems={usageDetails.unavailableItems}
                invoiceExpandedDefault={usageExpandedDefault}
                title={t('usagePayment')}
                tooltip={usageTooltip ?? t('usagePaymentTooltip')}
                hideCoverage={hideInnerCoverage}
                footer={usageFooter}
                usage
              />
            )}
            {docsLink?.href && (
              <Link
                data-test-id={TEST_IDS.priceSummaryDocsLink}
                label={docsLink.text || t('docsLink')}
                href={docsLink.href}
                target='_blank'
                className={styles.docsLink}
              />
            )}
          </div>
        </Scroll>
      )}
    </div>
  );
}
