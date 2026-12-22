import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';

import { BookmarkButton } from '../../../shared/BookmarkButton';
import { isTabletOrMobileLayout } from '../../../shared/utils';
import { WEBINAR_TEST_IDS } from '../../constants';
import type { WebinarPageActionOptions } from '../../types';
import { WebinarShare, WebinarShareOptions } from './helperComponents/WebinarShare';
import styles from './styles.module.scss';

type WebinarPageActionsProps = Pick<WebinarShareOptions, 'getShareTime'> & {
  pageActions: WebinarPageActionOptions;
  /** @default false */
  sticky?: boolean;
};

export function WebinarPageActions(props: WebinarPageActionsProps) {
  const { pageActions, getShareTime, sticky = false } = props;
  const { layoutType } = useAdaptiveLayout();
  const compact = sticky || isTabletOrMobileLayout(layoutType);

  return (
    <div className={styles.actions} data-compact={compact || undefined}>
      <WebinarShare
        compact={compact}
        mobile={isMobileLayout(layoutType)}
        shareUrl={pageActions.shareUrl}
        getShareTime={getShareTime}
        testId={sticky ? WEBINAR_TEST_IDS.stickyShare : WEBINAR_TEST_IDS.share}
      />
      <BookmarkButton
        pageActions={pageActions}
        compact={compact}
        testId={sticky ? WEBINAR_TEST_IDS.stickyBookmark : WEBINAR_TEST_IDS.bookmark}
      />
    </div>
  );
}
