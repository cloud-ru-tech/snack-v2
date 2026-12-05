import { Button } from '@ds/button';
import { Carousel } from '@ds/carousel';
import { CrossSVG } from '@ds/icons/interface/system';
import { InfoBlock } from '@ds/info-block';
import { Typography } from '@ds/typography';
import { useLayoutEffect } from '@ds/utils';
import cn from 'classnames';
import { ReactNode, useRef, useState } from 'react';

import { CONTENT_STATE, SURFACE, TEST_IDS } from '../../constants';
import { NoteItemProps, ReleaseNotesContentState, Surface } from '../../types';
import { NoteItem, NoteItemSkeleton } from '../NoteItem';
import styles from './styles.module.scss';

const SLIDE_TRANSITION_MS = 400;

export type ReleaseNotesContentProps = {
  /** Визуальное состояние */
  contentState: ReleaseNotesContentState;
  /** Новости */
  items: NoteItemProps[];
  /** Состояние загрузки */
  loading?: boolean;
  /** Текущая страница, zero-based */
  pageIndex: number;
  /** Поверхность */
  surface: Surface;
  /** Заголовок no-data */
  noDataTitle: string;
  /** Описание no-data */
  noDataDescription: string;
  /** Заголовок ошибки */
  errorTitle: string;
  /** Описание ошибки */
  errorDescription: string;
  /** Label retry-кнопки */
  retryLabel: string;
  /** Смена страницы */
  onPageChange(pageIndex: number): void;
  /** Повторная загрузка */
  onDataErrorRetryClick?(): void;
};

function InfoBlockDescription({ children }: { children: ReactNode }) {
  return (
    <Typography data-test-id={TEST_IDS.releaseNotesContentTypography} variant='body' size='m'>
      {children}
    </Typography>
  );
}

export function ReleaseNotesContent({
  contentState,
  items,
  loading,
  pageIndex,
  surface,
  noDataTitle,
  noDataDescription,
  errorTitle,
  errorDescription,
  retryLabel,
  onPageChange,
  onDataErrorRetryClick,
}: ReleaseNotesContentProps) {
  const total = items.length;
  const hasItems = total > 0;
  const isMobileCarousel =
    surface === SURFACE.BottomSheet && !loading && contentState === CONTENT_STATE.Data && hasItems;
  const previousPageIndex = useRef(pageIndex);
  const [outgoingPageIndex, setOutgoingPageIndex] = useState<number>();

  useLayoutEffect(() => {
    const previousPage = previousPageIndex.current;
    previousPageIndex.current = pageIndex;

    if (!isMobileCarousel || previousPage === pageIndex) {
      setOutgoingPageIndex(undefined);
      return;
    }

    setOutgoingPageIndex(previousPage);
    const timeout = window.setTimeout(() => setOutgoingPageIndex(undefined), SLIDE_TRANSITION_MS);
    return () => window.clearTimeout(timeout);
  }, [isMobileCarousel, pageIndex]);

  if (loading) {
    return (
      <div className={cn(styles.root, styles[surface])}>
        <div className={styles.skeletonSlide}>
          <NoteItemSkeleton surface={surface} />
        </div>
      </div>
    );
  }

  if (contentState === CONTENT_STATE.Error) {
    return (
      <div className={styles.stateWrapper} data-surface={surface}>
        <InfoBlock
          className={styles.state}
          size='l'
          title={errorTitle}
          content={<InfoBlockDescription>{errorDescription}</InfoBlockDescription>}
          icon={{
            'data-test-id': TEST_IDS.releaseNotesContentCrossIcon,
            icon: CrossSVG,
            appearance: 'neutral',
            background: true,
          }}
          data-test-id={TEST_IDS.releaseNotesError}
          footer={
            <Button
              view='filled'
              appearance='neutral'
              size='l'
              label={retryLabel}
              onClick={onDataErrorRetryClick}
              data-test-id={TEST_IDS.releaseNotesRetryButton}
            />
          }
        />
      </div>
    );
  }

  if (contentState === CONTENT_STATE.NoData || !hasItems) {
    return (
      <div className={styles.stateWrapper} data-surface={surface}>
        <InfoBlock
          className={styles.state}
          size='l'
          title={noDataTitle}
          content={<InfoBlockDescription>{noDataDescription}</InfoBlockDescription>}
          data-test-id={TEST_IDS.releaseNotesNoData}
        />
      </div>
    );
  }

  return (
    <div className={cn(styles.root, styles[surface])}>
      <Carousel
        data-test-id={TEST_IDS.releaseNotesContentCarousel}
        arrows={false}
        pagination={false}
        swipe
        transition={SLIDE_TRANSITION_MS / 1000}
        state={{ page: pageIndex, onChange: onPageChange }}
        className={styles.carousel}
      >
        {items.map((item, index) => (
          <NoteItem
            key={`${item.title}-${item.image.src}`}
            {...item}
            surface={surface}
            active={index === pageIndex || index === outgoingPageIndex}
          />
        ))}
      </Carousel>
    </div>
  );
}
