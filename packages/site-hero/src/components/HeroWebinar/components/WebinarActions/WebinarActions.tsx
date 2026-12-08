import { Button } from '@ds/button';
import { UsersSVG } from '@ds/icons/interface/product';
import { CalendarSVG, CheckSVG, DownloadSVG } from '@ds/icons/interface/system';

import { siteHeroLocale } from '../../../../locale';
import { WEBINAR_TEST_IDS } from '../../constants';
import styles from '../../styles.module.scss';
import { HeroWebinarProps } from '../../types';
import { getCountKey } from '../../utils';

type WebinarActionsProps = Pick<HeroWebinarProps, 'registeredCount' | 'registered' | 'onAddToCalendar' | 'status'> & {
  href?: string;
  label?: string;
};

export function WebinarActions(props: WebinarActionsProps) {
  const { status, registered, registeredCount, href, label, onAddToCalendar } = props;
  const { t, lang } = siteHeroLocale.useTranslations();

  const announce = status === 'announce';
  const showRegistered = announce && registered;

  return (
    <div className={styles.actionGroup}>
      <div className={styles.buttons}>
        {showRegistered ? (
          <>
            <span className={styles.registered}>
              <CheckSVG size={16} aria-hidden />
              {t('registered')}
            </span>
            {onAddToCalendar && (
              <Button
                appearance='neutral'
                view='outline'
                size='l'
                label={t('calendar')}
                icon={<CalendarSVG />}
                onClick={onAddToCalendar}
                data-test-id={WEBINAR_TEST_IDS.calendar}
              />
            )}
          </>
        ) : (
          href && (
            <Button
              as='a'
              href={href}
              appearance='primary'
              size='l'
              icon={announce ? undefined : <DownloadSVG />}
              label={label ?? t(announce ? 'submitRegistration' : 'requestMaterials')}
              data-test-id={WEBINAR_TEST_IDS.primaryAction}
            />
          )
        )}
      </div>
      {announce &&
        (showRegistered ? (
          <span className={styles.caption}>{t('registeredHint')}</span>
        ) : (
          registeredCount !== undefined && (
            <span className={styles.caption}>
              <UsersSVG size={16} aria-hidden />
              {t(getCountKey('registered', lang, registeredCount), {
                count: registeredCount,
              })}
            </span>
          )
        ))}
    </div>
  );
}
