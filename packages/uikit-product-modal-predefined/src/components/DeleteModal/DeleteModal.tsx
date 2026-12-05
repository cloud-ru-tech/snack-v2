import { APPEARANCE } from '@ds/button';
import { ModalCustom, WIDTH } from '@ds/modal';
import { QuestionTooltip } from '@ds/tooltip';
import { useRef } from 'react';

import { CONFIRM_TEXT_VARIANT, TEST_IDS } from '../../constants';
import { InputConfirm } from '../../helperComponents';
import { useTextFieldValidation } from '../../hooks';
import { modalPredefinedLocale } from '../../locale';
import styles from '../../shared/styles.module.scss';
import { DeleteModalProps } from '../../types';

export function DeleteModal({
  open,
  onClose,
  mode,
  closeOnPopstate,
  objectType,
  titleTooltip,
  onDelete,
  deleting,
  content,
  confirmText,
  hideConfirmCopyButton,
  subtitle,
  confirmTextVariant = CONFIRM_TEXT_VARIANT.Name,
  ...rest
}: DeleteModalProps) {
  const { t } = modalPredefinedLocale.useTranslations();
  const inputRef = useRef<HTMLInputElement>(null);
  const { value, error, handleChange, reset, validate } = useTextFieldValidation({
    target: confirmText,
    errorText: t('confirm.error'),
  });
  const shouldShowConfirm = Boolean(confirmText);
  const title = objectType ? t('deleteModal.title', { objectType }) : t('deleteModal.fallbackTitle');
  const confirmPlaceholder =
    confirmTextVariant === CONFIRM_TEXT_VARIANT.Text ? t('confirm.textPlaceholder') : t('confirm.namePlaceholder');

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleApproveClick = () => {
    if (!validate()) {
      inputRef.current?.focus();
      return;
    }

    onDelete(handleClose);
  };

  return (
    <ModalCustom
      open={open}
      onClose={handleClose}
      mode={mode}
      closeOnPopstate={closeOnPopstate}
      width={WIDTH.S}
      {...rest}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.deleteModal}
    >
      <ModalCustom.Header
        data-test-id={TEST_IDS.deleteModalTitleTooltipModalCustomHeader}
        title={title}
        subtitle={subtitle}
        slotAfterTitle={
          titleTooltip ? (
            <QuestionTooltip
              data-test-id={TEST_IDS.deleteModalTitleTooltipQuestionTooltip}
              size='s'
              tip={titleTooltip}
            />
          ) : undefined
        }
      />
      <ModalCustom.Body
        data-test-id={TEST_IDS.deleteModalBodyModalCustomBody}
        className={styles.body}
        content={
          <div className={styles.content}>
            {content ?? t('deleteModal.content')}
            {shouldShowConfirm && (
              <InputConfirm
                data-test-id={TEST_IDS.deleteModalInputConfirm}
                ref={inputRef}
                confirmText={confirmText ?? ''}
                hideConfirmCopyButton={hideConfirmCopyButton}
                value={value}
                error={error}
                size='l'
                copyLineAlign='start'
                confirmLabel={t('deleteModal.confirmLabel')}
                placeholder={confirmPlaceholder}
                onChange={handleChange}
              />
            )}
          </div>
        }
      />
      <ModalCustom.Footer
        data-test-id={TEST_IDS.deleteModalModalCustomFooter}
        cancelButton={{
          'data-test-id': TEST_IDS.cancelButton,
          label: t('deleteModal.cancel'),
          onClick: handleClose,
        }}
        approveButton={{
          'data-test-id': TEST_IDS.approveButton,
          label: t('deleteModal.approve'),
          appearance: APPEARANCE.Critical,
          loading: deleting,
          onClick: handleApproveClick,
        }}
      />
    </ModalCustom>
  );
}
