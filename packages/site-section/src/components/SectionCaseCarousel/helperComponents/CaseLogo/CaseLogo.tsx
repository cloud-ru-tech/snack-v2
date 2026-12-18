import { SiteImage } from '@ds/site-media';
import { useState } from 'react';

import { CASE_CAROUSEL_TEST_IDS as TEST_IDS } from '../../constants';
import styles from '../../styles.module.scss';
import { SectionCaseCarouselItem } from '../../types';

export function CaseLogo({ src, alt }: SectionCaseCarouselItem['logo']) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <span className={styles.company}>{alt}</span>;
  }

  return (
    <SiteImage
      className={styles.logo}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      data-test-id={TEST_IDS.logo}
    />
  );
}
