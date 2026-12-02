import { Typography } from '@ds/typography';
import { useEffect, useState } from 'react';

import { ExpertPhotoPlaceholder } from './ExpertPhotoPlaceholder';
import styles from './styles.module.scss';
import { SectionExpert } from './types';

type ExpertCardProps = SectionExpert & {
  'data-test-id'?: string;
};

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
        <Typography as='p' weight='thin' variant='headline' size='s' className={styles.name}>
          {name} {surname}
        </Typography>
        <Typography as='p' weight='thin' variant='body' size='m' className={styles.position}>
          {position}
        </Typography>
      </div>
    </article>
  );
}
