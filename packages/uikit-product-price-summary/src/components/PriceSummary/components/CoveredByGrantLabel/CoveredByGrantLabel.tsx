import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { APPEARANCE, PromoTag, ROLE_APPEARANCE, SIZE } from '@ds/promo-tag';
import { Tooltip } from '@ds/tooltip';
import cn from 'classnames';

import { TEST_IDS } from '../../../../constants';
import { priceSummaryLocale } from '../../../../locale';
import styles from './styles.module.scss';

export type CoveredByGrantLabelProps = {
  covered: boolean;
  className?: string;
};

export function CoveredByGrantLabel({ covered, className }: CoveredByGrantLabelProps) {
  const { layoutType } = useAdaptiveLayout();
  const { t } = priceSummaryLocale.useTranslations();
  const label = covered ? t('coveredByGrant') : t('notCoveredByGrant');
  const tooltip = covered ? t('coveredByGrantTooltip') : t('notCoveredByGrantTooltip');

  return (
    <Tooltip
      data-test-id={TEST_IDS.coveredByGrantLabelQuestionTooltip}
      tip={tooltip}
      placement='top'
      trigger={layoutType === LAYOUT_TYPE.Mobile ? 'click' : 'hoverAndFocus'}
      disableSpanWrapper
    >
      <button type='button' className={cn(styles.coveredByGrant, className)}>
        <PromoTag
          as='span'
          className={styles.tag}
          data-test-id={TEST_IDS.coveredByGrantLabelPromoTag}
          appearance={covered ? APPEARANCE.Primary : APPEARANCE.Neutral}
          roleAppearance={ROLE_APPEARANCE.Decor}
          size={SIZE.Xs}
          label={label}
        />
      </button>
    </Tooltip>
  );
}
