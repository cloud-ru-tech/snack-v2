import { ModalCustom, WIDTH } from '@ds/modal';
import { extractSupportProps } from '@ds/utils';

import { CONTENT_STATE, TEST_IDS } from '../../constants';
import { useReleaseNotesNavigation } from '../../hooks';
import { modalPredefinedLocale } from '../../locale';
import { ReleaseNotesProps } from '../../types';
import { ReleaseNotesContent } from '../ReleaseNotesContent';
import { ReleaseNotesFooter } from '../ReleaseNotesFooter';
import styles from './styles.module.scss';

export function DesktopReleaseNotes({
  open,
  onClose,
  closeOnPopstate,
  contentState = CONTENT_STATE.Data,
  items,
  loading,
  onReadLaterClick,
  onDataErrorRetryClick,
  onSlideChange,
  ...rest
}: ReleaseNotesProps) {
  const { t } = modalPredefinedLocale.useTranslations();
  const {
    pageIndex,
    readablePageNumber,
    setPage,
    handleClose,
    handleReadLaterClick,
    handleNextPageClick,
    handlePrevPageClick,
  } = useReleaseNotesNavigation({ onClose, onReadLaterClick, onSlideChange });
  const shouldShowFooter = contentState === CONTENT_STATE.Data && (loading || items.length > 0);

  return (
    <ModalCustom
      open={open}
      onClose={handleClose}
      closeOnPopstate={closeOnPopstate}
      width={WIDTH.M}
      data-content-state={contentState}
      data-surface='modal'
      {...extractSupportProps(rest)}
    >
      <ModalCustom.Header
        data-test-id={TEST_IDS.desktopReleaseNotesModalCustomHeader}
        title={t('releaseNotes.title')}
      />
      <ModalCustom.Body
        data-test-id={TEST_IDS.desktopReleaseNotesBodyModalCustomBody}
        className={styles.body}
        content={
          <ReleaseNotesContent
            contentState={contentState}
            items={items}
            loading={loading}
            pageIndex={pageIndex}
            surface='modal'
            noDataTitle={t('releaseNotes.noDataTitle')}
            noDataDescription={t('releaseNotes.noDataDescription')}
            errorTitle={t('releaseNotes.errorTitle')}
            errorDescription={t('releaseNotes.errorDescription')}
            retryLabel={t('releaseNotes.retry')}
            onPageChange={setPage}
            onDataErrorRetryClick={onDataErrorRetryClick}
          />
        }
      />
      {shouldShowFooter ? (
        <ModalCustom.Footer data-test-id={TEST_IDS.desktopReleaseNotesModalCustomFooter}>
          <ReleaseNotesFooter
            surface='modal'
            loading={loading}
            total={items.length}
            pageIndex={pageIndex}
            readablePageNumber={readablePageNumber}
            readLaterLabel={t('releaseNotes.readLater')}
            onPageChange={setPage}
            onReadLaterClick={handleReadLaterClick}
            onPrevPageClick={handlePrevPageClick}
            onNextPageClick={() => handleNextPageClick(items.length)}
          />
        </ModalCustom.Footer>
      ) : (
        // Нижнюю safe-area окна несёт футер; без него отступ рисуется здесь, как в `DesktopModal`.
        <div className={styles.safeAreaBottom} />
      )}
    </ModalCustom>
  );
}
