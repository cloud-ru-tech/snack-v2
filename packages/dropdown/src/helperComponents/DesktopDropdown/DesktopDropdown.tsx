import { Divider } from '@ds/divider';
import { PopoverPrivate } from '@ds/popover-private';
import { excludeSupportProps, extractSupportProps } from '@ds/utils';
import cn from 'classnames';

import { TEST_IDS } from '../../constants';
import styles from '../../styles.module.scss';
import { DropdownProps } from '../../types';
import { DropdownBody } from '../DropdownBody';

/**
 * Desktop-поверхность Dropdown'а: popover (`PopoverPrivate`) с topBar / body / bottomBar.
 * Internal — наружу не реэкспортится; рендерится адаптивным `Dropdown` по контексту раскладки.
 */
export function DesktopDropdown({
  className,
  children,
  content,
  title,
  slotAfterTitle,
  search,
  footer,
  headerDivider,
  footerDivider,
  state,
  bodyPadding,
  trigger = 'click',
  placement = 'bottom-start',
  triggerRef,
  widthStrategy = 'gte',
  triggerClassName,
  disableSpanWrapper,
  ...rest
}: DropdownProps) {
  if (!children && !triggerRef) {
    return null;
  }

  const hasTopBar = Boolean(title || slotAfterTitle || search);

  return (
    <PopoverPrivate
      data-test-id={TEST_IDS.desktopDropdownAcrylicPopoverPrivate}
      placement={placement}
      popoverContent={
        <div
          className={cn(styles.root, className)}
          {...extractSupportProps(rest)}
          data-acrylic-appearance='neutral'
          data-acrylic-level='2Level'
        >
          <div className={styles.acrylic} />
          <div className={styles.dropdownContent}>
            {hasTopBar && (
              <div className={styles.topBar}>
                {(title || slotAfterTitle) && (
                  <div className={styles.headlineWrapper}>
                    {title}
                    {slotAfterTitle}
                  </div>
                )}
                {search}
              </div>
            )}
            {hasTopBar && headerDivider && (
              <Divider data-test-id={TEST_IDS.desktopDropdownHeaderDivider} className={styles.headerDivider} />
            )}
            <DropdownBody state={state} bodyPadding={bodyPadding}>
              {content}
            </DropdownBody>
            {footer && footerDivider && (
              <Divider data-test-id={TEST_IDS.desktopDropdownFooterDivider} className={styles.footerDivider} />
            )}
            {footer && <div className={styles.bottomBar}>{footer}</div>}
          </div>
        </div>
      }
      trigger={trigger}
      triggerRef={triggerRef}
      hasArrow={false}
      widthStrategy={widthStrategy}
      triggerClassName={cn(styles.defaultTriggerClassName, triggerClassName)}
      disableSpanWrapper={disableSpanWrapper}
      {...excludeSupportProps(rest)}
    >
      {children}
    </PopoverPrivate>
  );
}
