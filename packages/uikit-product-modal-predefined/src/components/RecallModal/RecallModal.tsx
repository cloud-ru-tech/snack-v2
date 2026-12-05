import { APPEARANCE } from '@ds/button';
import { ModalCustom, WIDTH } from '@ds/modal';
import { QuestionTooltip } from '@ds/tooltip';
import { useRef } from 'react';

import { TEST_IDS } from '../../constants';
import { InputConfirm } from '../../helperComponents';
import { useTextFieldValidation } from '../../hooks';
import { modalPredefinedLocale } from '../../locale';
import styles from '../../shared/styles.module.scss';
import { RecallModalProps } from '../../types';

export function RecallModal({
  open,
  onClose,
  mode,
  closeOnPopstate,
  titleTooltip,
  onRecall,
  loading,
  content,
  confirmText,
  hideConfirmCopyButton,
  subtitle,
  ...rest
}: RecallModalProps) {
  const { t } = modalPredefinedLocale.useTranslations();
  const inputRef = useRef<HTMLInputElement>(null);
  const { value, error, handleChange, reset, validate } = useTextFieldValidation({
    target: confirmText,
    errorText: t('confirm.error'),
  });
  const shouldShowConfirm = Boolean(confirmText);

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleApproveClick = () => {
    if (!validate()) {
      inputRef.current?.focus();
      return;
    }

    onRecall(handleClose);
  };

  return (
    <ModalCustom
      open={open}
      onClose={handleClose}
      mode={mode}
      closeOnPopstate={closeOnPopstate}
      width={WIDTH.S}
      {...rest}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.recallModal}
    >
      <ModalCustom.Header
        data-test-id={TEST_IDS.recallModalTitleTooltipModalCustomHeader}
        title={t('recallModal.title')}
        subtitle={subtitle}
        slotAfterTitle={
          titleTooltip ? (
            <QuestionTooltip
              data-test-id={TEST_IDS.recallModalTitleTooltipQuestionTooltip}
              size='s'
              tip={titleTooltip}
            />
          ) : undefined
        }
      />
      <ModalCustom.Body
        data-test-id={TEST_IDS.recallModalBodyModalCustomBody}
        className={styles.body}
        content={
          <div className={styles.content}>
            {content ?? t('recallModal.content')}
            {shouldShowConfirm && (
              <InputConfirm
                data-test-id={TEST_IDS.recallModalInputConfirm}
                ref={inputRef}
                confirmText={confirmText ?? ''}
                confirmLabel={t('recallModal.confirmLabel')}
                hideConfirmCopyButton={hideConfirmCopyButton}
                value={value}
                error={error}
                size='l'
                copyLineAlign='start'
                placeholder={t('confirm.namePlaceholder')}
                onChange={handleChange}
              />
            )}
          </div>
        }
      />
      <ModalCustom.Footer
        data-test-id={TEST_IDS.recallModalModalCustomFooter}
        cancelButton={{
          'data-test-id': TEST_IDS.cancelButton,
          label: t('recallModal.cancel'),
          onClick: handleClose,
        }}
        approveButton={{
          'data-test-id': TEST_IDS.approveButton,
          label: t('recallModal.approve'),
          appearance: APPEARANCE.Critical,
          loading: loading,
          onClick: handleApproveClick,
        }}
      />
    </ModalCustom>
  );
}
