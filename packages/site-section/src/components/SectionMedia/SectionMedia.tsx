import { SiteVideoProps } from '@ds/site-media';

import { TEST_IDS } from '../../constants';
import { MediaContent } from '../../helperComponents';
import { SectionMediaContent } from '../../types';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';

export type SectionMediaProps = Omit<SectionBasicProps, 'children'> &
  Pick<SiteVideoProps, 'onPlay' | 'onError'> & {
    /** Изображение или видео. Медиа занимает ширину содержимого секции с пропорцией 16:9. */
    media: SectionMediaContent;
  };

/** Секция сайта с заголовком и изображением или видео; раскладка наследуется от AdaptiveProvider. */
export function SectionMedia({ media, onPlay, onError, ...props }: SectionMediaProps) {
  return (
    <SectionBasic {...props} data-test-id={props['data-test-id'] ?? TEST_IDS.section}>
      <MediaContent media={media} onPlay={onPlay} onError={onError} />
    </SectionBasic>
  );
}
