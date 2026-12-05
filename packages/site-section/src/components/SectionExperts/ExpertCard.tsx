import { Typography } from '@ds/typography';
import { DataTestIdProps } from '@ds/utils';
import { useEffect, useState } from 'react';

import { TEST_IDS } from '../../constants';
import { ExpertPhotoPlaceholder } from './ExpertPhotoPlaceholder';
import styles from './styles.module.scss';
import { SectionExpert } from './types';

type ExpertCardProps = SectionExpert & DataTestIdProps;

export function ExpertCard({ image, name, surname, position, 'data-test-id': testId }: ExpertCardProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [image]);

  const showPhoto = Boolean(image) && !imageError;

  return (
    <article className={styles.card} data-test-id={testId}>
      <div className={styles.photo}>
        {showPhoto ? (
          <img className={styles.image} src={image} alt='' onError={() => setImageError(true)} />
        ) : (
          <ExpertPhotoPlaceholder className={styles.placeholder} />
        )}
      </div>
      <div className={styles.details}>
        <Typography
          data-test-id={TEST_IDS.expertCardNameTypography}
          as='p'
          weight='thin'
          variant='headline'
          size='s'
          className={styles.name}
        >
          {name} {surname}
        </Typography>
        <Typography
          data-test-id={TEST_IDS.expertCardPositionTypography}
          as='p'
          weight='thin'
          variant='body'
          size='m'
          className={styles.position}
        >
          {position}
        </Typography>
      </div>
    </article>
  );
}
