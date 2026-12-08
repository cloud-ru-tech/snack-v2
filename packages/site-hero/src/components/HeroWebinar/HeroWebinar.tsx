import { isMobileLayout, LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Breadcrumbs } from '@ds/breadcrumbs';
import { CalendarSVG } from '@ds/icons/interface/system';
import { LocationSVG } from '@ds/icons/interface/web';
import { PromoTag } from '@ds/promo-tag';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { extractSupportProps, useValueControl } from '@ds/utils';
import cn from 'classnames';
import { MouseEventHandler, useCallback, useEffect, useRef, useState } from 'react';

import { siteHeroLocale } from '../../locale';
import {
  WebinarActions,
  WebinarNav,
  WebinarPageActions,
  WebinarPoster,
  WebinarRecording,
  WebinarSpeakers,
  WebinarStickyBar,
} from './components';
import { WEBINAR_TEST_IDS } from './constants';
import { useWebinarNavigation } from './hooks';
import styles from './styles.module.scss';
import { HeroWebinarProps } from './types';
import { offsetWebinarAnchor } from './utils';

const STATUS_APPEARANCE = { announce: 'blue', record: 'green', noRecord: 'neutral' } as const;
const HERO_THEME = { colorScheme: COLOR_SCHEME.Dark };

/** Первый экран страницы вебинара с регистрацией, записью и материалами мероприятия. */
export function HeroWebinar(props: HeroWebinarProps) {
  const {
    title,
    status,
    dateLabel,
    formatLabel,
    durationLabel,
    startAt,
    registeredCount,
    registered,
    poster,
    video,
    onPlay,
    startTime,
    speakers,
    breadcrumbs,
    navigation,
    pageActions,
    formId,
    registrationLink,
    onAddToCalendar,
    sticky = true,
    showStageGrid = true,
    id,
    className,
    ...rest
  } = props;

  const { t } = siteHeroLocale.useTranslations();
  const { layoutType } = useAdaptiveLayout();

  const section = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const stickyBar = useRef<HTMLDivElement>(null);

  const activeHref = useWebinarNavigation(navigation, stickyBar);
  const [scrolledPast, setScrolledPast] = useState(false);

  const [isSaved, setSaved] = useValueControl({
    value: pageActions?.saved,
    defaultValue: false,
    onChange: pageActions?.onSavedChange,
  });

  const announce = status === 'announce';
  const record = status === 'record';
  const thumbnail = record ? (video?.poster ?? poster) : poster;

  const formHref = formId ? `#${encodeURIComponent(formId)}` : undefined;
  const actionHref = (announce && registrationLink?.href) || formHref;
  const hasAction = actionHref || (announce && (registered || registeredCount !== undefined));

  useEffect(() => {
    const element = section.current;

    if (!sticky || !element || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setScrolledPast(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, [sticky]);

  useEffect(() => {
    if (stickyBar.current) {
      stickyBar.current.inert = !scrolledPast;
    }
  }, [scrolledPast, sticky]);

  const handleClickCapture = useCallback<MouseEventHandler<HTMLElement>>(event => {
    offsetWebinarAnchor(event, stickyBar.current);
  }, []);

  const pageActionProps = {
    ...pageActions,
    saved: Boolean(isSaved),
    onSavedChange: setSaved,
    getShareTime: record ? () => mediaRef.current?.querySelector('video')?.currentTime : undefined,
  };

  const nav = navigation?.length ? <WebinarNav items={navigation} activeHref={activeHref} /> : undefined;

  const mediaFirst = isMobileLayout(layoutType) || (record && layoutType === LAYOUT_TYPE.Tablet);

  const details = (
    <div key='details' className={styles.body}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <PromoTag
            data-test-id={WEBINAR_TEST_IDS.status}
            size='s'
            label={t(status)}
            roleAppearance='decor'
            appearance={STATUS_APPEARANCE[status]}
          />
          {dateLabel && (
            <span>
              <CalendarSVG size={24} aria-hidden />
              {dateLabel}
            </span>
          )}
          {formatLabel && (
            <span>
              <LocationSVG size={24} aria-hidden />
              {formatLabel}
            </span>
          )}
          {durationLabel && <span>{durationLabel}</span>}
        </div>
        <h1 className={styles.title}>{title}</h1>
        {speakers && speakers.length > 0 && <WebinarSpeakers speakers={speakers} />}
      </div>
      {hasAction && (
        <WebinarActions
          status={status}
          registered={registered}
          registeredCount={registeredCount}
          href={actionHref}
          label={announce ? registrationLink?.label : undefined}
          onAddToCalendar={onAddToCalendar}
        />
      )}
    </div>
  );

  const media = (
    <div key='media' className={styles.media} data-test-id={WEBINAR_TEST_IDS.media}>
      {record ? (
        <WebinarRecording
          key={video?.src}
          onPlay={onPlay}
          mediaRef={mediaRef}
          video={video && { ...video, poster: thumbnail }}
          startTime={startTime}
        />
      ) : (
        <WebinarPoster poster={poster} startAt={startAt} ended={!announce} />
      )}
    </div>
  );

  return (
    <section
      id={id}
      ref={section}
      onClickCapture={handleClickCapture}
      className={cn(styles.section, className)}
      data-layout-type={layoutType}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? WEBINAR_TEST_IDS.root}
    >
      <ChildThemeProvider value={HERO_THEME} className={styles.surface}>
        <div className={styles.inner}>
          {(Boolean(breadcrumbs?.length) || pageActions) && (
            <div className={styles.top}>
              {breadcrumbs && breadcrumbs.length > 0 && (
                <div className={styles.crumbs}>
                  <Breadcrumbs data-test-id={WEBINAR_TEST_IDS.breadcrumbs} items={breadcrumbs} size='xs' />
                </div>
              )}
              {pageActions && (
                <div className={styles.pageActions}>
                  <WebinarPageActions {...pageActionProps} />
                </div>
              )}
            </div>
          )}
          <div className={styles.stage} data-record={record || undefined} data-grid={showStageGrid || undefined}>
            {mediaFirst ? [media, details] : [details, media]}
          </div>
          {nav}
        </div>
        {sticky && (
          <div
            data-test-id={WEBINAR_TEST_IDS.stickyBar}
            className={styles.sticky}
            ref={stickyBar}
            data-visible={scrolledPast || undefined}
            aria-hidden={!scrolledPast}
          >
            <WebinarStickyBar
              title={title}
              thumbnail={thumbnail}
              navigation={nav}
              compactActions={
                pageActions && (
                  // При скрытии панели закрываем и меню, которое Droplist выводит в портал.
                  <WebinarPageActions key={scrolledPast ? 'visible' : 'hidden'} {...pageActionProps} sticky />
                )
              }
              materialsHref={announce ? undefined : formHref}
            />
          </div>
        )}
      </ChildThemeProvider>
    </section>
  );
}
