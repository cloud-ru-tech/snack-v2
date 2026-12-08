import { useEffect, useState } from 'react';

import { siteHeroLocale } from '../../../../../../locale';
import styles from '../../../../styles.module.scss';

const MINUTE = 60_000;
const HOURS_PER_DAY = 24;
const MINUTES_PER_HOUR = 60;

type CountdownProps = {
  startAt: string;
};

export function Countdown(props: CountdownProps) {
  const { startAt } = props;
  const { t } = siteHeroLocale.useTranslations();
  const [now, setNow] = useState<number>();

  const start = Date.parse(startAt);

  useEffect(() => {
    if (!Number.isFinite(start)) {
      return;
    }

    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      const current = Date.now();
      const remaining = start - current;

      setNow(current);

      if (remaining > 0) {
        timer = setTimeout(tick, remaining % MINUTE || MINUTE);
      }
    }

    tick();

    return () => clearTimeout(timer);
  }, [start]);

  if (now === undefined || !Number.isFinite(start) || now >= start) {
    return null;
  }

  const minutes = Math.ceil((start - now) / MINUTE);
  const units = [
    { label: t('days'), value: Math.floor(minutes / (HOURS_PER_DAY * MINUTES_PER_HOUR)) },
    { label: t('hours'), value: Math.floor(minutes / MINUTES_PER_HOUR) % HOURS_PER_DAY },
    { label: t('minutes'), value: minutes % MINUTES_PER_HOUR },
  ];

  return (
    <div className={styles.overlay} role='timer' aria-label={t('untilStart')}>
      <span className={styles.timerCaption}>{t('untilStart')}</span>
      <div className={styles.digits}>
        {units.map(({ label, value }) => (
          <span key={label} className={styles.unit}>
            <strong>{String(value).padStart(2, '0')}</strong>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
