import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Button } from '@ds/button';
import { Card } from '@ds/card';
import { SiteImage } from '@ds/site-media';
import { RichText } from '@ds/site-rich-text';

import { siteSectionLocale } from '../../../../locale';
import { isDesktopLayout } from '../../../../utils';
import { PARTNERS_TEST_IDS } from '../../constants';
import styles from '../../styles.module.scss';
import { SectionPartnersItem } from '../../types';

type PartnerTestimonialProps = {
  item: SectionPartnersItem;
  announce: boolean;
};

export function PartnerTestimonial({ item: { image, quote, caseLink }, announce }: PartnerTestimonialProps) {
  const { layoutType } = useAdaptiveLayout();
  const { t } = siteSectionLocale.useTranslations();

  return (
    <div className={styles.testimonial}>
      <Card className={styles.card} radius='l' interactive={false} data-test-id={PARTNERS_TEST_IDS.card}>
        <div className={styles.cardContent}>
          <blockquote className={styles.quote} aria-live={announce ? 'polite' : 'off'}>
            <RichText tag='span' content={quote} data-test-id={PARTNERS_TEST_IDS.quote} />
          </blockquote>
          {caseLink && (
            <Button
              as='a'
              href={caseLink.href}
              data-test-id={PARTNERS_TEST_IDS.caseLink}
              target={caseLink.target}
              rel={caseLink.target === '_blank' ? 'noopener noreferrer' : undefined}
              label={t('partnersViewCase')}
              appearance='neutral'
              size={isDesktopLayout(layoutType) ? 'l' : 'm'}
              fullWidth={layoutType === LAYOUT_TYPE.Mobile}
            />
          )}
        </div>
      </Card>
      <div className={styles.imageFrame} data-test-id={PARTNERS_TEST_IDS.imageFrame}>
        <SiteImage {...image} className={styles.image} data-test-id={PARTNERS_TEST_IDS.image} />
      </div>
    </div>
  );
}
