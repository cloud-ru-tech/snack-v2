import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Avatar } from '@ds/avatar';
import { Dropdown } from '@ds/dropdown';
import { ChevronDownSVG } from '@ds/icons/interface/system';
import { useThemeClassnames } from '@ds/theme';
import { Typography } from '@ds/typography';
import cn from 'classnames';
import { useState } from 'react';

import { siteHeroLocale } from '../../../../locale';
import { WEBINAR_TEST_IDS } from '../../constants';
import { WebinarSpeaker } from '../../types';
import { getCountKey } from '../../utils';
import { Speaker } from './helperComponents/Speaker';
import styles from './styles.module.scss';

type WebinarSpeakersProps = {
  speakers: WebinarSpeaker[];
};

const VISIBLE_AVATARS = 3;

export function WebinarSpeakers(props: WebinarSpeakersProps) {
  const { speakers } = props;
  const { t, lang } = siteHeroLocale.useTranslations();
  const { layoutType } = useAdaptiveLayout();
  const themeClassName = useThemeClassnames();
  const [open, setOpen] = useState(false);

  const count = speakers.length;

  if (!count) {
    return null;
  }

  if (count === 1) {
    return <Speaker {...speakers[0]} index={0} />;
  }

  const isDesktop = layoutType === LAYOUT_TYPE.Desktop || layoutType === LAYOUT_TYPE.DesktopSmall;
  const countLabel = t(getCountKey('speakers', lang, count), { count });

  return (
    <Dropdown
      data-test-id={WEBINAR_TEST_IDS.speakers}
      open={open}
      onOpenChange={setOpen}
      widthStrategy='auto'
      className={cn(themeClassName, { [styles.desktopDropdown]: isDesktop })}
      disableSpanWrapper
      content={
        <ul className={styles.list} aria-label={countLabel}>
          {speakers.map((speaker, index) => (
            <li key={`${speaker.name}-${index}`}>
              <Speaker {...speaker} index={index} />
            </li>
          ))}
        </ul>
      }
    >
      <button type='button' className={styles.trigger} aria-expanded={open} aria-label={countLabel}>
        <span className={styles.avatars} aria-hidden>
          {speakers.slice(0, VISIBLE_AVATARS).map((speaker, index) => (
            <Avatar
              key={`${speaker.name}-${index}`}
              data-test-id={WEBINAR_TEST_IDS.previewAvatar(index)}
              size='l'
              name={speaker.name}
              src={speaker.photo}
              showTwoSymbols
            />
          ))}
          {count > VISIBLE_AVATARS && <span className={styles.remainder}>+{count - VISIBLE_AVATARS}</span>}
        </span>
        <Typography as='span' variant='title' size='m' data-test-id={WEBINAR_TEST_IDS.speakerCount}>
          {countLabel}
        </Typography>
        <ChevronDownSVG size={16} aria-hidden className={styles.chevron} />
      </button>
    </Dropdown>
  );
}
