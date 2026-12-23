import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Button } from '@ds/button';
import { ChevronRightSVG } from '@ds/icons/interface/system';
import { SiteImage } from '@ds/site-media';
import { RichText } from '@ds/site-rich-text';

import { siteHeroLocale } from '../../../../locale';
import { TEST_IDS } from '../../constants';
import { HeroPromo } from '../../types';
import styles from './styles.module.scss';

export type HeroPromoContentProps = Pick<HeroPromo, 'title' | 'description' | 'image' | 'imageAlt' | 'showButton'>;

export function HeroPromoContent(props: HeroPromoContentProps) {
  const { title, description, image, imageAlt = '', showButton = true } = props;

  const { t } = siteHeroLocale.useTranslations();
  const { layoutType } = useAdaptiveLayout();

  return (
    <span className={styles.content} data-layout-type={layoutType}>
      {image && (
        <span className={styles.imageArea}>
          <SiteImage
            className={styles.image}
            src={image}
            alt={imageAlt}
            draggable={false}
            data-test-id={TEST_IDS.promoImage}
          />
        </span>
      )}
      <span className={styles.copy}>
        <RichText tag='span' content={title} className={styles.title} data-test-id={TEST_IDS.promoTitle} />
        {description && (
          <span className={styles.description} data-test-id={TEST_IDS.promoDescription}>
            {description}
          </span>
        )}
        {showButton && layoutType !== LAYOUT_TYPE.Mobile && (
          <Button
            as='span'
            view='function'
            appearance='neutral'
            size='m'
            label={t('learnMore')}
            icon={<ChevronRightSVG />}
            iconPosition='after'
            minWidth={false}
            className={styles.more}
            aria-hidden
            data-test-id={TEST_IDS.promoMore}
          />
        )}
      </span>
    </span>
  );
}
