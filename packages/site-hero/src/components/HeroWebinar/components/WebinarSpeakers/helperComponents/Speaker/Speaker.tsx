import { Avatar } from '@ds/avatar';
import { Typography } from '@ds/typography';

import { WEBINAR_TEST_IDS } from '../../../../constants';
import { WebinarSpeaker } from '../../../../types';
import styles from '../../styles.module.scss';

type SpeakerProps = WebinarSpeaker & {
  index: number;
};

export function Speaker(props: SpeakerProps) {
  const { name, photo, description, index } = props;

  return (
    <div className={styles.speaker}>
      <Avatar
        data-test-id={WEBINAR_TEST_IDS.speakerAvatar(index)}
        size='l'
        name={name}
        src={photo}
        showTwoSymbols
        aria-hidden
      />
      <div className={styles.identity}>
        <Typography as='span' variant='title' size='m' data-test-id={WEBINAR_TEST_IDS.speakerName(index)}>
          {name}
        </Typography>
        {description && (
          <Typography
            as='span'
            variant='body'
            weight='thin'
            size='s'
            className={styles.description}
            data-test-id={WEBINAR_TEST_IDS.speakerDescription(index)}
          >
            {description}
          </Typography>
        )}
      </div>
    </div>
  );
}
