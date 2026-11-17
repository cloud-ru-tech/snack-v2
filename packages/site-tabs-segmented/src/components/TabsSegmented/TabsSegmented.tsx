import { ChildThemeProvider, COLOR_SCHEME, ThemeAppearance } from '@ds/theme';
import { extractSupportProps, useValueControl } from '@ds/utils';
import cn from 'classnames';
import { FocusEvent, KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react';

import { APPEARANCE, ORIENTATION, SIZE } from '../../constants';
import { Segment, VerticalSegment } from '../../helperComponents';
import { Appearance, TabsSegmentedProps } from '../../types';
import { getFirstEnabledValue, getNextFocusIndex } from '../../utils';
import styles from './styles.module.scss';

// Figma: у appearance=onAccent режим цвета приколот к тёмному, у default наследуется.
const APPEARANCE_THEME: Record<Appearance, Partial<ThemeAppearance>> = {
  [APPEARANCE.Default]: {},
  [APPEARANCE.OnAccent]: { colorScheme: COLOR_SCHEME.Dark },
};

/**
 * Сегментированные вкладки (Figma `tabsSegmentedV2`): `horizontal` — ряд подписей в общей обводке,
 * `vertical` — боковое меню, выбранная вкладка раскрывает описание и ссылку.
 * Клавиатура: в порядке Tab одна вкладка (выбранная), стрелки по направлению ряда и Home/End переводят фокус,
 * Enter/Space выбирают.
 */
export function TabsSegmented({
  items,
  value: valueProp,
  defaultValue,
  onChange,
  size = SIZE.M,
  appearance = APPEARANCE.Default,
  className,
  ...rest
}: TabsSegmentedProps) {
  const orientation = rest.orientation ?? ORIENTATION.Horizontal;
  const listRef = useRef<HTMLDivElement>(null);
  const [focusedValue, setFocusedValue] = useState<string>();

  // При смене ориентации вкладка в фокусе размонтируется без события blur.
  useEffect(() => {
    setFocusedValue(undefined);
  }, [orientation]);

  const [value, setValue] = useValueControl<string>({
    value: valueProp,
    defaultValue: defaultValue ?? getFirstEnabledValue(items),
    onChange,
  });

  const handleSelect = useCallback(
    (next: string) => {
      if (next !== value) {
        setValue(next);
      }
    },
    [setValue, value],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const tabs = Array.from(
        listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? [],
      );
      const currentIndex = tabs.indexOf(event.target as HTMLButtonElement);

      // Клавиши со ссылки «Подробнее» внутри вертикальной вкладки — не навигация по вкладкам.
      if (currentIndex === -1) {
        return;
      }

      const nextIndex = getNextFocusIndex(event.key, currentIndex, tabs.length, orientation);

      if (nextIndex !== undefined) {
        event.preventDefault();
        tabs[nextIndex]?.focus();
      }
    },
    [orientation],
  );

  // Фокус ушёл из ряда — при следующем входе по Tab фокус снова попадает на выбранную вкладку.
  const handleBlur = useCallback((event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setFocusedValue(undefined);
    }
  }, []);

  const enabledValues = items.filter(item => !item.disabled).map(item => item.value);
  const isVertical = rest.orientation === ORIENTATION.Vertical;
  const tabbableValue =
    [focusedValue, value].find(candidate => candidate !== undefined && enabledValues.includes(candidate)) ??
    enabledValues[0];

  const getSegmentProps = (itemValue: string) => ({
    size,
    appearance,
    selected: itemValue === value,
    tabbable: itemValue === tabbableValue,
    onSelect: handleSelect,
    onFocusSegment: setFocusedValue,
  });

  // Обёртка провайдера темы рендерит классы `sn-*` в разметке, поэтому тема есть и в SSR-HTML.
  return (
    <ChildThemeProvider value={APPEARANCE_THEME[appearance]} className={styles.themeScope}>
      {/* Фокус получают вкладки (одна в порядке Tab), ряд только перехватывает стрелки — как в segment-control. */}
      {/* eslint-disable-next-line jsx-a11y/interactive-supports-focus */}
      <div
        ref={listRef}
        role='tablist'
        aria-orientation={orientation}
        className={cn(styles.tabsSegmented, className)}
        data-orientation={orientation}
        data-size={size}
        data-appearance={appearance}
        data-wrap={(!isVertical && rest.wrap) || undefined}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        {...extractSupportProps(rest)}
      >
        {isVertical
          ? items.map(item => <VerticalSegment key={item.value} {...item} {...getSegmentProps(item.value)} />)
          : items.map(item => <Segment key={item.value} {...item} {...getSegmentProps(item.value)} />)}
      </div>
    </ChildThemeProvider>
  );
}
