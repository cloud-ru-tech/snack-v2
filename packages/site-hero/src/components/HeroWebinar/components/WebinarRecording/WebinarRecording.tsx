import { SiteVideo, VideoPlayerProps } from '@ds/site-media';
import { isBrowser } from '@ds/utils';
import { ReactEventHandler, RefObject, useCallback, useRef } from 'react';

import { WEBINAR_TEST_IDS } from '../../constants';

type WebinarRecordingProps = {
  onPlay?(): void;
  video?: VideoPlayerProps;
  mediaRef: RefObject<HTMLDivElement>;
  startTime?: number;
};

export function WebinarRecording(props: WebinarRecordingProps) {
  const { video, onPlay, mediaRef, startTime } = props;
  const appliedStart = useRef(false);

  const handleLoadedMetadata = useCallback<ReactEventHandler<HTMLDivElement>>(
    event => {
      const player = event.target;

      if (appliedStart.current || !(player instanceof HTMLVideoElement)) {
        return;
      }

      appliedStart.current = true;

      const sharedTime = isBrowser() ? new URLSearchParams(window.location.search).get('t') : null;
      const timeFromUrl = sharedTime?.trim() ? Number(sharedTime) : NaN;
      const initialTime = Number.isFinite(timeFromUrl) && timeFromUrl >= 0 ? timeFromUrl : (startTime ?? 0);

      if (Number.isFinite(initialTime) && initialTime > 0 && Number.isFinite(player.duration)) {
        player.currentTime = Math.min(initialTime, player.duration);
      }
    },
    [startTime],
  );

  return (
    <div ref={mediaRef} onLoadedMetadataCapture={handleLoadedMetadata}>
      <SiteVideo data-test-id={WEBINAR_TEST_IDS.video} onPlay={onPlay} video={video} />
    </div>
  );
}
