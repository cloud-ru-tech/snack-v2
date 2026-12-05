import { AiPager } from '@ds/ai-pager';
import { Button } from '@ds/button';
import { CloseSVG } from '@ds/icons/interface/product';
import { ChevronDownSVG } from '@ds/icons/interface/system';
import { isString, useLayoutEffect, useUncontrolledProp } from '@ds/utils';
import cn from 'classnames';
import { CSSProperties, MouseEvent, ReactElement, useCallback, useId, useRef, useState } from 'react';

import {
  APPEARANCE,
  COLLAPSED_CONTENT_DEFAULT_MAX_LINES,
  COLLAPSED_CONTENT_MAX_HEIGHT_PX,
  TEST_IDS,
  TITLE_MAX_LINES,
} from './constants';
import { TruncateIfString } from './helperComponents/TruncateIfString';
import { aiFieldRequestLocale } from './locale';
import styles from './styles.module.scss';
import { AiFieldRequestProps } from './types';
import { isEllipsisOverflow } from './utils/isEllipsisOverflow';
import { resolveCollapsedContentMetrics } from './utils/resolveCollapsedContentMetrics';
import { syncClippedControls } from './utils/syncClippedControls';

export function AiFieldRequest({
  title,
  icon,
  pager,
  onClose,
  content,
  hint,
  appearance = APPEARANCE.Primary,
  open: openProp,
  onOpenChange,
  showMore,
  maxHeight = COLLAPSED_CONTENT_MAX_HEIGHT_PX,
  primaryAction,
  secondaryAction,
  className,
  'data-test-id': dataTestId = TEST_IDS.root,
  ...rest
}: AiFieldRequestProps): ReactElement {
  const { t } = aiFieldRequestLocale.useTranslations();
  const primaryActionLoading = primaryAction.loading ?? false;
  const [open, setOpen] = useUncontrolledProp(openProp, false, onOpenChange);
  const titleId = useId();
  const contentId = useId();
  const contentRef = useRef<HTMLDivElement>(null);
  const hasContent = content != null && typeof content !== 'boolean' && content !== '';
  const contentIsString = isString(content);
  const [canExpand, setCanExpand] = useState(false);
  const [collapsedText, setCollapsedText] = useState({
    maxHeightPx: maxHeight,
    maxLines: COLLAPSED_CONTENT_DEFAULT_MAX_LINES,
  });

  const measureOverflow = useCallback(() => {
    const node = contentRef.current;
    if (!node) {
      setCanExpand(false);
      return;
    }

    if (contentIsString) {
      const metrics = resolveCollapsedContentMetrics(node, maxHeight);
      setCollapsedText(current =>
        current.maxHeightPx === metrics.maxHeightPx && current.maxLines === metrics.maxLines ? current : metrics,
      );
    }

    // В раскрытом состоянии переполнения нет по определению — вердикт свёрнутого состояния
    // не трогаем, иначе кнопка «Скрыть» на кадр пропадёт при сворачивании и уронит фокус.
    if (open) {
      return;
    }

    setCanExpand(
      node.scrollHeight > node.clientHeight + 1 || (contentIsString && isEllipsisOverflow(node.firstElementChild)),
    );
  }, [contentIsString, open, maxHeight]);

  useLayoutEffect(() => {
    const node = contentRef.current;
    const collapsedSlot = open || contentIsString ? null : node;
    const managedControls = new Set<HTMLElement>();
    let cancelled = false;

    const syncContentLayout = () => {
      if (cancelled) {
        return;
      }

      measureOverflow();

      if (collapsedSlot) {
        syncClippedControls(collapsedSlot, managedControls);
      }
    };

    syncContentLayout();

    const fontsReady = typeof document !== 'undefined' ? document.fonts?.ready : undefined;
    if (fontsReady) {
      fontsReady.then(syncContentLayout).catch(() => undefined);
    }

    const resizeObserver = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(syncContentLayout);
    if (node && resizeObserver) {
      resizeObserver.observe(node);
      for (const child of node.children) {
        resizeObserver.observe(child);
      }
    }

    const contentObserver =
      collapsedSlot && typeof MutationObserver !== 'undefined' ? new MutationObserver(syncContentLayout) : null;
    if (collapsedSlot && contentObserver) {
      contentObserver.observe(collapsedSlot, { childList: true, subtree: true });
    }

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      contentObserver?.disconnect();
      for (const control of managedControls) {
        control.inert = false;
      }
    };
  }, [measureOverflow, content, contentIsString, open]);

  const expandOverride = contentIsString ? undefined : showMore;
  const hasExpandControl = hasContent && expandOverride !== false;
  const showExpandControl = expandOverride ?? (open || canExpand);
  const primaryAppearance = appearance === APPEARANCE.Destructive ? 'critical' : 'primary';

  const handleToggleOpen = () => {
    setOpen(!open);
  };

  const handlePrimaryActionClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (primaryActionLoading) {
      return;
    }

    primaryAction.onClick?.(event);
  };

  const handleSecondaryActionClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (primaryActionLoading) {
      return;
    }

    secondaryAction.onClick?.(event);
  };

  const contentStyle: CSSProperties | undefined = open
    ? undefined
    : { maxHeight: contentIsString ? collapsedText.maxHeightPx : maxHeight };

  return (
    <div
      {...rest}
      className={cn(styles.root, className)}
      data-appearance={appearance}
      data-open={open || undefined}
      data-loading={primaryActionLoading || undefined}
      data-test-id={dataTestId}
    >
      <div className={styles.card} role='region' aria-labelledby={titleId} data-test-id={TEST_IDS.card}>
        <div className={styles.headline}>
          {icon != null && icon !== false && icon !== '' && (
            <span className={styles.icon} aria-hidden>
              {icon}
            </span>
          )}
          <div className={styles.labelContainer}>
            <div
              id={titleId}
              className={cn(styles.title, !isString(title) && styles.titleClamp)}
              data-test-id={TEST_IDS.title}
            >
              <TruncateIfString maxLines={TITLE_MAX_LINES}>{title}</TruncateIfString>
            </div>
          </div>
          {pager && <AiPager data-test-id={TEST_IDS.aiFieldRequestAiPager} {...pager} />}
          {onClose && (
            <Button
              view='simple'
              appearance='neutral'
              size='s'
              icon={<CloseSVG />}
              className={styles.close}
              aria-label={t('close')}
              data-test-id={TEST_IDS.close}
              onClick={onClose}
            />
          )}
        </div>

        <div className={styles.body}>
          <div
            ref={contentRef}
            id={contentId}
            className={styles.content}
            style={contentStyle}
            data-open={open || undefined}
            data-test-id={TEST_IDS.content}
          >
            <TruncateIfString maxLines={open ? undefined : collapsedText.maxLines}>{content}</TruncateIfString>
          </div>
        </div>

        <div className={styles.footer}>
          {hasExpandControl && (
            <Button
              view='function'
              appearance='primary'
              size='m'
              label={open ? t('showLess') : t('showMore')}
              icon={<ChevronDownSVG className={styles.expandIcon} data-open={open || undefined} />}
              iconPosition='after'
              minWidth={false}
              className={cn(styles.expand, !showExpandControl && styles.expandHidden)}
              data-test-id={TEST_IDS.expand}
              aria-controls={contentId}
              aria-expanded={open}
              aria-hidden={!showExpandControl || undefined}
              tabIndex={showExpandControl ? 0 : -1}
              onClick={handleToggleOpen}
            />
          )}

          <div className={styles.actions}>
            <Button
              view='outline'
              appearance='neutral'
              size='m'
              label={secondaryAction.label}
              disabled={primaryActionLoading}
              data-test-id={TEST_IDS.secondaryAction}
              onClick={handleSecondaryActionClick}
            />
            <Button
              view='filled'
              appearance={primaryAppearance}
              size='m'
              label={primaryAction.label}
              loading={primaryActionLoading}
              data-test-id={TEST_IDS.primaryAction}
              onClick={handlePrimaryActionClick}
            />
          </div>
        </div>
      </div>

      {hint != null && hint !== false && hint !== '' ? (
        <div className={styles.hint} data-test-id={TEST_IDS.hint}>
          {hint}
        </div>
      ) : null}
    </div>
  );
}
