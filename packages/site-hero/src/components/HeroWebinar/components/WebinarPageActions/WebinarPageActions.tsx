import { isMobileLayout, LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Button } from '@ds/button';
import { BookmarkSVG } from '@ds/icons/interface/product';
import { toaster } from '@ds/toaster';
import { useValueControl } from '@ds/utils';

import { siteHeroLocale } from '../../../../locale';
import { WEBINAR_TEST_IDS } from '../../constants';
import { WebinarShare, WebinarShareOptions } from './helperComponents/WebinarShare';
import styles from './styles.module.scss';

type WebinarPageActionsProps = WebinarShareOptions & {
  saved?: boolean;
  onSavedChange?(saved: boolean): void;
  onOpenBookmarks?(): void;
  /** @default false */
  sticky?: boolean;
};

export function WebinarPageActions(props: WebinarPageActionsProps) {
  const { saved, onSavedChange, onOpenBookmarks, shareUrl, getShareTime, sticky = false } = props;
  const { t } = siteHeroLocale.useTranslations();
  const { layoutType } = useAdaptiveLayout();

  const [isSaved, setSaved] = useValueControl({ value: saved, defaultValue: false, onChange: onSavedChange });
  const saveLabel = isSaved ? t('saved') : t('save');

  const mobile = isMobileLayout(layoutType);
  const compact = sticky || layoutType === LAYOUT_TYPE.Tablet || mobile;

  function toggleBookmark() {
    setSaved(!isSaved);

    if (isSaved) {
      toaster.userAction.neutral({
        'data-test-id': WEBINAR_TEST_IDS.bookmarkToast,
        className: styles.bookmarkToast,
        label: t('bookmarkRemoved'),
        action: { label: t('undo'), onClick: () => setSaved(true) },
      });
    } else {
      toaster.userAction.success({
        'data-test-id': WEBINAR_TEST_IDS.bookmarkToast,
        label: t('bookmarkAdded'),
        action: onOpenBookmarks && { label: t('openBookmarks'), onClick: onOpenBookmarks },
      });
    }
  }

  return (
    <div className={styles.actions} data-compact={compact || undefined}>
      <WebinarShare
        compact={compact}
        mobile={mobile}
        shareUrl={shareUrl}
        getShareTime={getShareTime}
        testId={sticky ? WEBINAR_TEST_IDS.stickyShare : WEBINAR_TEST_IDS.share}
      />
      <Button
        appearance='neutral'
        view='function'
        size='m'
        minWidth={compact}
        icon={<BookmarkSVG className={isSaved ? styles.savedIcon : undefined} />}
        label={compact ? undefined : saveLabel}
        aria-label={saveLabel}
        aria-pressed={Boolean(isSaved)}
        data-test-id={sticky ? WEBINAR_TEST_IDS.stickyBookmark : WEBINAR_TEST_IDS.bookmark}
        onClick={toggleBookmark}
      />
    </div>
  );
}
