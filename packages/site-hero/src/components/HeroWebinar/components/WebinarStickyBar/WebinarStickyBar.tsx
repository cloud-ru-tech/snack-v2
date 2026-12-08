import { isMobileLayout, LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Button } from '@ds/button';
import { DownloadSVG } from '@ds/icons/interface/system';
import { SiteImage } from '@ds/site-media';
import { Typography } from '@ds/typography';
import { ReactNode } from 'react';

import { siteHeroLocale } from '../../../../locale';
import { WEBINAR_TEST_IDS } from '../../constants';
import styles from './styles.module.scss';

type WebinarStickyBarProps = {
  title: string;
  thumbnail?: string;
  materialsHref?: string;
  navigation?: ReactNode;
  compactActions?: ReactNode;
};

export function WebinarStickyBar(props: WebinarStickyBarProps) {
  const { title, thumbnail, materialsHref, navigation, compactActions } = props;
  const { t } = siteHeroLocale.useTranslations();
  const { layoutType } = useAdaptiveLayout();

  const isMobile = isMobileLayout(layoutType);
  const isDesktop = layoutType === LAYOUT_TYPE.Desktop || layoutType === LAYOUT_TYPE.DesktopSmall;

  return (
    <div className={styles.bar} data-mobile={isMobile || undefined}>
      <div className={styles.identity}>
        {thumbnail && (
          <SiteImage
            data-test-id={WEBINAR_TEST_IDS.stickyThumbnail}
            src={thumbnail}
            alt=''
            className={styles.thumbnail}
          />
        )}
        <Typography
          data-test-id={WEBINAR_TEST_IDS.stickyTitle}
          as='span'
          variant='label'
          size='m'
          className={styles.title}
        >
          {title}
        </Typography>
      </div>
      {isDesktop && navigation && <div className={styles.navigation}>{navigation}</div>}
      {((!isMobile && compactActions) || materialsHref) && (
        <div className={styles.actions}>
          {!isMobile && compactActions}
          {materialsHref && (
            <Button
              className={isDesktop ? styles.materials : undefined}
              data-test-id={WEBINAR_TEST_IDS.stickyMaterials}
              as='a'
              size='m'
              appearance='primary'
              label={isMobile ? undefined : t('stickyMaterials')}
              aria-label={t('requestMaterials')}
              icon={<DownloadSVG />}
              href={materialsHref}
            />
          )}
        </div>
      )}
    </div>
  );
}
