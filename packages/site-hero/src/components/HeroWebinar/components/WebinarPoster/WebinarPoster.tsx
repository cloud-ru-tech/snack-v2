import { SiteImage } from '@ds/site-media';

import { siteHeroLocale } from '../../../../locale';
import { WEBINAR_TEST_IDS } from '../../constants';
import styles from '../../styles.module.scss';
import { Countdown } from './helperComponents/Countdown';

type WebinarPosterProps = {
  poster?: string;
  startAt?: string;
  ended: boolean;
};

export function WebinarPoster(props: WebinarPosterProps) {
  const { poster, startAt, ended } = props;
  const { t } = siteHeroLocale.useTranslations();

  return (
    <div className={styles.poster}>
      {poster && <SiteImage data-test-id={WEBINAR_TEST_IDS.poster} src={poster} alt='' className={styles.image} />}
      {startAt && !ended && <Countdown startAt={startAt} />}
      {ended && <span className={styles.overlay}>{t('missingRecording')}</span>}
    </div>
  );
}
