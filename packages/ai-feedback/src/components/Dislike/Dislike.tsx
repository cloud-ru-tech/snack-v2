import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { BottomSheet } from '@ds/bottom-sheet';
import { APPEARANCE, Button, SIZE, VIEW } from '@ds/button';
import { DislikeFilledSVG, DislikeOutlineSVG } from '@ds/icons/interface/product';
import { PLACEMENT, Popover, TRIGGER } from '@ds/popover';
import { ChildThemeProvider, DENSITY } from '@ds/theme';
import { Tooltip } from '@ds/tooltip';
import { useValueControl } from '@ds/utils';
import { MouseEvent, useCallback } from 'react';

import { TEST_IDS } from '../../constants';
import { aiFeedbackLocale } from '../../locale';
import { DislikeProps } from '../../types';
import { DislikeForm } from '../DislikeForm';
import styles from './styles.module.scss';

export function Dislike({
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  submitted = false,
  disclosure = true,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  state,
  showComment,
  reasons,
  reason,
  defaultReason,
  onReasonChange,
  comment,
  defaultComment,
  onCommentChange,
  showSupport,
  onSubmit,
  onSupport,
  className,
  onClick,
  onMouseEnter,
  'data-test-id': dataTestId = TEST_IDS.trigger,
  ...rest
}: DislikeProps) {
  const { t } = aiFeedbackLocale.useTranslations();
  const { layoutType } = useAdaptiveLayout();
  const isMobile = isMobileLayout(layoutType);
  const [checked = false, setChecked] = useValueControl<boolean>({
    value: checkedProp,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });
  const [open = false, setOpen] = useValueControl<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  // Форма размонтируется вместе с поповером и листом. Черновик живёт здесь.
  const [commentValue = '', setCommentValue] = useValueControl<string>({
    value: comment,
    defaultValue: defaultComment,
    onChange: onCommentChange,
  });
  const [reasonId, setReasonId] = useValueControl<string | undefined>({
    value: reason,
    defaultValue: defaultReason,
    onChange: onReasonChange,
  });
  const formOpen = disclosure && open;
  const hoverOpensForm = disclosure && !isMobile && checked && !submitted;

  const handleOpenChange = useCallback(
    (next: boolean) => {
      setOpen(next);
      if (next && !checked) {
        setChecked(true);
      }
    },
    [checked, setChecked, setOpen],
  );

  const handleClose = useCallback(() => {
    handleOpenChange(false);
  }, [handleOpenChange]);

  const handleMouseEnter = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      onMouseEnter?.(event);
      if (!hoverOpensForm || open) {
        return;
      }

      setOpen(true);
    },
    [hoverOpensForm, onMouseEnter, open, setOpen],
  );

  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      // Поповер слушает клик на внешней обёртке. Гасим всплытие до неё: иначе preventDefault
      // в onClick потребителя не мешает поповеру открыть форму, а собственный toggle срабатывает дважды.
      if (!isMobile && disclosure) {
        event.stopPropagation();
      }
      if (event.defaultPrevented) {
        return;
      }

      if (!disclosure) {
        setChecked(!checked);
        return;
      }

      if (checked) {
        setChecked(false);
        if (open) {
          setOpen(false);
        }
        return;
      }

      handleOpenChange(true);
    },
    [checked, disclosure, handleOpenChange, isMobile, onClick, open, setChecked, setOpen],
  );

  const trigger = (
    <Tooltip
      data-test-id={TEST_IDS.dislikeTooltip}
      tip={t('dislike.tooltip')}
      placement={PLACEMENT.Top}
      open={formOpen || hoverOpensForm ? false : undefined}
    >
      <Button
        {...rest}
        className={className}
        view={VIEW.Function}
        appearance={APPEARANCE.Neutral}
        size={SIZE.M}
        icon={checked ? <DislikeFilledSVG /> : <DislikeOutlineSVG />}
        aria-label={t('dislike.tooltip')}
        aria-pressed={checked}
        aria-expanded={disclosure ? formOpen : undefined}
        data-checked={checked || undefined}
        data-test-id={dataTestId}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
      />
    </Tooltip>
  );

  if (!disclosure) {
    return trigger;
  }

  const form = (
    <DislikeForm
      data-test-id={TEST_IDS.form}
      state={state}
      showComment={showComment}
      reasons={reasons}
      reason={reasonId ?? ''}
      onReasonChange={setReasonId}
      comment={commentValue}
      onCommentChange={setCommentValue}
      showSupport={showSupport}
      onSubmit={onSubmit}
      onSupport={onSupport}
    />
  );

  if (isMobile) {
    return (
      <>
        {trigger}
        <BottomSheet
          data-test-id={TEST_IDS.dislikeSheetThemeBottomSheet}
          open={formOpen}
          onClose={handleClose}
          aria-label={t('dislike.title')}
          content={
            <ChildThemeProvider value={{ density: DENSITY.Comfort }} className={styles.sheetTheme}>
              {form}
            </ChildThemeProvider>
          }
        />
      </>
    );
  }

  return (
    <Popover
      data-test-id={TEST_IDS.dislikePopover}
      open={formOpen}
      onOpenChange={handleOpenChange}
      trigger={TRIGGER.Click}
      placement={PLACEMENT.Bottom}
      triggerClassName={styles.trigger}
      content={form}
    >
      {trigger}
    </Popover>
  );
}
