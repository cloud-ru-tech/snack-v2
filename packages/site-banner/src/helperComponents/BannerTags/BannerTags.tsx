import { APPEARANCE, PromoTag, ROLE_APPEARANCE, SIZE } from '@ds/promo-tag';
import { QuestionTooltip, SIZE as TOOLTIP_SIZE, TRIGGER } from '@ds/tooltip';

import { TEST_IDS } from '../../constants';
import { siteBannerLocale } from '../../locale';
import { BannerTag } from '../../types';
import { hasBannerTip } from '../../utils';
import styles from './styles.module.scss';

export type BannerTagsProps = {
  /** Теги. */
  tags: BannerTag[];
};

export function BannerTags({ tags }: BannerTagsProps) {
  const { t } = siteBannerLocale.useTranslations();
  const items = tags.flatMap((tag, index) => {
    const label = tag?.label ?? '';
    const hasLabel = typeof label === 'string' && label.trim() !== '';
    const hasTip = hasBannerTip(tag?.tip);

    if (!hasLabel && !hasTip) {
      return [];
    }

    return (
      <PromoTag
        key={hasLabel ? `${index}-${label}` : index}
        size={SIZE.S}
        label={hasLabel ? label : undefined}
        appearance={tag.appearance ?? APPEARANCE.Neutral}
        roleAppearance={ROLE_APPEARANCE.Decor}
        afterContent={
          hasTip ? (
            <span className={styles.tip} data-test-id={TEST_IDS.tagTooltip}>
              <QuestionTooltip
                data-test-id={TEST_IDS.tagTooltipContent}
                tip={tag.tip}
                size={TOOLTIP_SIZE.XS}
                trigger={TRIGGER.HoverAndFocusVisible}
                triggerLabel={hasLabel ? t('tagTip', { label }) : t('tagTipByNumber', { number: index + 1 })}
              />
            </span>
          ) : undefined
        }
        data-test-id={TEST_IDS.tag}
      />
    );
  });

  if (!items.length) {
    return null;
  }

  return (
    <div className={styles.tags} data-test-id={TEST_IDS.tags}>
      {items}
    </div>
  );
}
