import { Button } from '@ds/button';
import { ChevronRightSVG } from '@ds/icons/interface/system';
import { renderIcon } from '@ds/site-utils';
import { ChildThemeProvider, COLOR_SCHEME, ThemeAppearance, useThemeAppearance } from '@ds/theme';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { MouseEvent, useCallback, useId, useMemo } from 'react';

import { SIZE, TEST_IDS } from '../../constants';
import { siteTabsSegmentedLocale } from '../../locale';
import { Appearance, Size, VerticalTabsSegmentedItem } from '../../types';
import { SEGMENT_ICON_SIZE, SMALL_ICON_SIZE, STATE_LAYER } from '../constants';
import { SegmentLabel } from '../SegmentLabel';
import styles from './styles.module.scss';

export type VerticalSegmentProps = VerticalTabsSegmentedItem & {
  size: Size;
  appearance: Appearance;
  selected: boolean;
  tabbable: boolean;
  onSelect(value: string): void;
  onFocusSegment(value: string): void;
};

const SAME_THEME: Partial<ThemeAppearance> = {};

/**
 * Вкладка бокового меню `TabsSegmented` (Figma `tabSegmentV2`, orientation=vertical).
 *
 * Вкладка (`role=tab`) не может содержать ссылку, поэтому ячейка — обёртка без роли: в ней вкладка с подписью,
 * описание и ссылка «Подробнее». Кликабельна вся ячейка — псевдоэлемент вкладки растянут на неё, ссылка поверх.
 */
export function VerticalSegment({
  id,
  value,
  label,
  icon,
  description,
  link,
  disabled,
  className,
  size,
  appearance,
  selected,
  tabbable,
  onClick,
  onSelect,
  onFocusSegment,
  ...rest
}: VerticalSegmentProps) {
  const { t } = siteTabsSegmentedLocale.useTranslations();
  const { appearance: theme } = useThemeAppearance();
  const descriptionId = useId();

  const showDescription = selected && Boolean(description);
  // Постоянная обёртка провайдера сохраняет фокус при выборе вкладки.
  const contentTheme = useMemo<Partial<ThemeAppearance>>(
    () =>
      selected
        ? { colorScheme: theme.colorScheme === COLOR_SCHEME.Dark ? COLOR_SCHEME.Light : COLOR_SCHEME.Dark }
        : SAME_THEME,
    [selected, theme.colorScheme],
  );

  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      onSelect(value);
    },
    [onClick, onSelect, value],
  );

  const handleFocus = useCallback(() => onFocusSegment(value), [onFocusSegment, value]);

  return (
    <div
      role='presentation'
      className={cn(styles.cell, className)}
      data-size={size}
      data-appearance={appearance}
      data-selected={selected || undefined}
      data-disabled={disabled || undefined}
    >
      <span
        className={styles.stateLayer}
        data-state={selected ? STATE_LAYER[appearance].selected : STATE_LAYER[appearance].default}
        aria-hidden
      />
      <ChildThemeProvider value={contentTheme} className={styles.themeScope}>
        {icon && (
          <span className={styles.icon} aria-hidden>
            {renderIcon(icon, size === SIZE.S ? SMALL_ICON_SIZE : SEGMENT_ICON_SIZE)}
          </span>
        )}
        <div className={styles.textWrapper}>
          <div className={styles.texts}>
            <button
              id={id}
              type='button'
              role='tab'
              aria-selected={selected}
              aria-describedby={showDescription ? descriptionId : undefined}
              tabIndex={tabbable ? 0 : -1}
              disabled={disabled}
              className={styles.tab}
              onClick={handleClick}
              onFocus={handleFocus}
              {...extractSupportProps(rest)}
            >
              <SegmentLabel label={label} />
            </button>
            {showDescription && (
              <p id={descriptionId} className={styles.description} data-test-id={TEST_IDS.itemDescription}>
                {description}
              </p>
            )}
          </div>
          {selected && link && (
            <Button
              {...(link.href && !disabled ? { as: 'a', href: link.href } : { type: 'button' })}
              disabled={disabled}
              label={link.label ?? t('linkLabel')}
              onClick={link.onClick}
              view='function'
              appearance='neutral'
              size={size === SIZE.L ? SIZE.M : SIZE.S}
              icon={<ChevronRightSVG />}
              iconPosition='after'
              minWidth={false}
              className={styles.link}
              data-test-id={link['data-test-id'] ?? TEST_IDS.itemLink}
            />
          )}
        </div>
      </ChildThemeProvider>
    </div>
  );
}
