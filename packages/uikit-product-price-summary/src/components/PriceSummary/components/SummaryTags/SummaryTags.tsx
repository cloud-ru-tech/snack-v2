import {
  APPEARANCE as PROMO_APPEARANCE,
  PromoTag,
  PromoTagProps,
  ROLE_APPEARANCE as PROMO_ROLE_APPEARANCE,
  SIZE as PROMO_SIZE,
} from '@ds/promo-tag';

import { TEST_IDS } from '../../../../constants';
import { priceSummaryLocale } from '../../../../locale';
import { CoveredByGrantLabel } from '../CoveredByGrantLabel';
import styles from './styles.module.scss';

export type SummaryTagsProps = {
  promoBadge?: Pick<PromoTagProps, 'label' | 'appearance'>;
  freeTier?: boolean;
  onFreeTierClick?(): void;
  coveredByGrants?: boolean;
};

export function SummaryTags({ promoBadge, freeTier, onFreeTierClick, coveredByGrants }: SummaryTagsProps) {
  const { t } = priceSummaryLocale.useTranslations();

  if (!promoBadge && !freeTier && coveredByGrants === undefined) {
    return null;
  }

  return (
    <div className={styles.tags}>
      {coveredByGrants !== undefined && <CoveredByGrantLabel covered={coveredByGrants} />}
      {promoBadge && (
        <PromoTag
          data-test-id={TEST_IDS.headerBlockPromoTag}
          appearance={PROMO_APPEARANCE.Green}
          {...promoBadge}
          size={PROMO_SIZE.Xs}
        />
      )}
      {freeTier && (
        <PromoTag
          data-test-id={TEST_IDS.headerBlockFreeTierTag}
          appearance={PROMO_APPEARANCE.Blue}
          roleAppearance={PROMO_ROLE_APPEARANCE.Decor}
          size={PROMO_SIZE.Xs}
          label={t('freeTier')}
          onClick={onFreeTierClick}
        />
      )}
    </div>
  );
}
