import { SiteImage } from '@ds/site-media';

import { siteSectionLocale } from '../../../../locale';
import { PARTNERS_TEST_IDS } from '../../constants';
import styles from '../../styles.module.scss';
import { SectionPartnersItem } from '../../types';

type PartnerLogosProps = {
  items: SectionPartnersItem[];
  value: string;
  panelId: string;
  interval: number;
  onSelect(value: string): void;
};

export function PartnerLogos({ items, value, panelId, interval, onSelect }: PartnerLogosProps) {
  const { t } = siteSectionLocale.useTranslations();

  return (
    <div className={styles.logos} role='group' aria-label={t('partnersCases')} data-test-id={PARTNERS_TEST_IDS.logos}>
      {items.map((item, index) => (
        <button
          type='button'
          key={item.value}
          className={styles.logo}
          aria-pressed={item.value === value}
          aria-controls={panelId}
          onClick={() => onSelect(item.value)}
        >
          <SiteImage
            {...item.logo}
            className={styles.logoImage}
            data-test-id={`${PARTNERS_TEST_IDS.logo}-${item.value}`}
          />
          {item.value === value && (
            <span
              key={interval}
              className={styles.progress}
              aria-hidden
              data-animate={interval > 0 || undefined}
              style={interval > 0 ? { animationDuration: `${interval}ms` } : undefined}
              onAnimationEnd={() => onSelect(items[(index + 1) % items.length].value)}
            />
          )}
        </button>
      ))}
    </div>
  );
}
