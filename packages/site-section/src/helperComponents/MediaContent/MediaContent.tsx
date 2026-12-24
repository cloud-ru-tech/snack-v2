import { SiteImage, SiteVideo, SiteVideoProps } from '@ds/site-media';

import { MEDIA_TYPE, TEST_IDS } from '../../constants';
import { SectionMediaContent } from '../../types';
import styles from './styles.module.scss';

export type MediaContentProps = Pick<SiteVideoProps, 'onPlay' | 'onError'> & {
  /** Изображение или видео. */
  media: SectionMediaContent;
};

/** Медиа секций: изображение или видео 16:9 со скруглением. Изображение по умолчанию загружается лениво. */
export function MediaContent({ media, onPlay, onError }: MediaContentProps) {
  if (media.type === MEDIA_TYPE.Image) {
    return (
      <SiteImage
        key={media.src}
        className={styles.image}
        data-preserve-aspect-ratio={media.preserveAspectRatio || undefined}
        src={media.src}
        alt={media.alt}
        onError={onError}
        loading={media.loading ?? 'lazy'}
        data-test-id={TEST_IDS.image}
      />
    );
  }

  return <SiteVideo data-test-id={TEST_IDS.mediaContentSiteVideo} video={media} onPlay={onPlay} onError={onError} />;
}
