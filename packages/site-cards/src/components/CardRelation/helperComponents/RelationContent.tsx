import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Button } from '@ds/button';
import { UsersSVG } from '@ds/icons/interface/product';
import { PlaySVG } from '@ds/icons/interface/system';
import { SiteImage } from '@ds/site-media';

import { CARD_RELATION_TEST_IDS, CARD_RELATION_TYPE } from '../../../constants';
import { siteCardsLocale } from '../../../locale';
import { CardRelationProps } from '../../../types';
import styles from '../styles.module.scss';

export function RelationContent(props: CardRelationProps) {
  const { type, title, titleTag: Heading = 'h3', meta, href, actionLabel, target, onClick, image } = props;
  const { t } = siteCardsLocale.useTranslations();
  const { layoutType } = useAdaptiveLayout();

  const compact = layoutType === LAYOUT_TYPE.Tablet || layoutType === LAYOUT_TYPE.Mobile;
  const upcoming = type === CARD_RELATION_TYPE.EventUpcoming;
  const showRecording = type === CARD_RELATION_TYPE.EventPast && props.hasRecording;
  const action = actionLabel?.trim() || t(type);

  return (
    <div className={styles.layout} data-compact={compact || undefined}>
      <SiteImage {...image} className={styles.image} data-test-id={CARD_RELATION_TEST_IDS.image} />
      <div className={styles.content}>
        <div className={styles.body}>
          <div className={styles.meta}>
            <span>
              {meta}
              {showRecording && (
                <span className={styles.separator} aria-hidden>
                  ·
                </span>
              )}
            </span>
            {upcoming && props.participantsCount !== undefined && (
              <span className={styles.detail}>
                <UsersSVG aria-label={t('participants')} role='img' />
                {props.participantsCount}
              </span>
            )}
            {showRecording && (
              <span className={styles.detail}>
                <PlaySVG aria-hidden />
                {t('recording')}
              </span>
            )}
          </div>
          <Heading className={styles.title}>{title}</Heading>
        </div>

        <div className={styles.footer}>
          {upcoming && (
            <div>
              <div className={styles.date}>{props.date}</div>
              {props.dateHint && <div className={styles.hint}>{props.dateHint}</div>}
            </div>
          )}
          <Button
            as='a'
            href={href}
            target={target}
            onClick={onClick}
            label={action}
            aria-label={`${action} — ${title}`}
            size={compact ? 'm' : 'l'}
            appearance='neutral'
            view={upcoming ? 'filled' : 'outline'}
            fullWidth={!upcoming}
            data-test-id={CARD_RELATION_TEST_IDS.link}
          />
        </div>
      </div>
    </div>
  );
}
