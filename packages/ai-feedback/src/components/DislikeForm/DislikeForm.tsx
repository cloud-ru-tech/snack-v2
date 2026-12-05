import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { Alert, APPEARANCE as ALERT_APPEARANCE, SIZE as ALERT_SIZE } from '@ds/alert';
import { APPEARANCE as BUTTON_APPEARANCE, Button, SIZE as BUTTON_SIZE, VIEW } from '@ds/button';
import { ChipToggle, SIZE as CHIP_SIZE } from '@ds/chips';
import { FieldTextArea, SIZE as FIELDS_SIZE } from '@ds/fields';
import { useValueControl } from '@ds/utils';
import cn from 'classnames';
import { useCallback, useRef } from 'react';

import { FORM_STATE, TEST_IDS } from '../../constants';
import { aiFeedbackLocale } from '../../locale';
import { DislikeFormProps } from '../../types';
import { useSheetCommentMaxHeight } from './hooks';
import styles from './styles.module.scss';
import { commentBoxStyle, resolveFormState } from './utils';

export function DislikeForm({
  state = FORM_STATE.Default,
  showComment = true,
  reasons,
  reason,
  defaultReason,
  onReasonChange,
  comment,
  defaultComment = '',
  onCommentChange,
  showSupport = false,
  onSubmit,
  onSupport,
  className,
  'data-test-id': dataTestId = TEST_IDS.form,
}: DislikeFormProps) {
  const { t } = aiFeedbackLocale.useTranslations();
  const { layoutType } = useAdaptiveLayout();
  const isMobile = isMobileLayout(layoutType);
  const formRef = useRef<HTMLDivElement>(null);
  const commentRef = useRef<HTMLDivElement>(null);
  const commentMaxHeight = useSheetCommentMaxHeight(isMobile, commentRef, formRef);
  const [commentValue = '', setComment] = useValueControl<string>({
    value: comment,
    defaultValue: defaultComment,
    onChange: onCommentChange,
  });
  const [reasonId, setReasonId] = useValueControl<string | undefined>({
    value: reason,
    defaultValue: defaultReason,
    onChange: onReasonChange,
  });
  const resolvedState = resolveFormState(state, commentValue, Boolean(reasonId));
  const isLoading = resolvedState === FORM_STATE.Loading;
  const isError = resolvedState === FORM_STATE.Error;
  const submitDisabled = resolvedState === FORM_STATE.Default || isLoading;

  const handleReasonChange = useCallback(
    (id: string, checked: boolean) => {
      setReasonId(checked ? id : undefined);
    },
    [setReasonId],
  );

  const handleSubmit = useCallback(() => {
    if (submitDisabled) {
      return;
    }

    onSubmit?.({ comment: commentValue, reason: reasonId });
  }, [commentValue, onSubmit, reasonId, submitDisabled]);

  const alertActions = showSupport ? { primary: { label: t('dislike.support'), onClick: onSupport } } : undefined;

  return (
    <div
      ref={formRef}
      className={cn(styles.form, isMobile && styles.fill, className)}
      data-form-state={resolvedState}
      data-loading={isLoading || undefined}
      data-test-id={dataTestId}
    >
      <p className={styles.title} data-test-id={TEST_IDS.title}>
        {t('dislike.title')}
      </p>
      {reasons != null && reasons.length > 0 && (
        <div className={styles.reasons} data-test-id={TEST_IDS.reasons}>
          {reasons.map(item => (
            <ChipToggle
              data-test-id={TEST_IDS.dislikeFormChipToggle(item.id)}
              key={item.id}
              size={CHIP_SIZE.S}
              label={item.label}
              checked={reasonId === item.id}
              disabled={isLoading}
              onChange={checked => handleReasonChange(item.id, checked)}
            />
          ))}
        </div>
      )}
      {showComment && (
        <div
          ref={commentRef}
          className={cn(styles.commentBox, isMobile ? styles.commentGrow : styles.commentFixed)}
          style={commentBoxStyle(commentMaxHeight)}
        >
          <FieldTextArea
            className={styles.commentControl}
            fieldClassName={styles.commentShell}
            data-test-id={TEST_IDS.comment}
            size={FIELDS_SIZE.S}
            value={commentValue}
            placeholder={t('dislike.commentPlaceholder')}
            disabled={isLoading}
            showClearButton={false}
            showCopyButton={false}
            minRows={1}
            onChange={setComment}
          />
        </div>
      )}
      {isError && (
        <Alert
          data-test-id={TEST_IDS.alert}
          appearance={ALERT_APPEARANCE.Error}
          size={ALERT_SIZE.S}
          title={t('dislike.errorTitle')}
          content={t('dislike.errorDescription')}
          actions={alertActions}
        />
      )}
      <div className={styles.footer}>
        <Button
          data-test-id={TEST_IDS.submit}
          view={VIEW.Filled}
          appearance={BUTTON_APPEARANCE.Primary}
          size={BUTTON_SIZE.S}
          label={t('dislike.submit')}
          disabled={submitDisabled}
          loading={isLoading}
          onClick={handleSubmit}
        />
      </div>
    </div>
  );
}
