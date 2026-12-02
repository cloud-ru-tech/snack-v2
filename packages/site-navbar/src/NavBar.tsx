import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { extractSupportProps, useValueControl, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { FocusEvent, MouseEvent, useEffect } from 'react';

import { NavBarLink } from './helperComponents/NavBarLink';
import styles from './styles.module.scss';
import { NavBarItem } from './types';
import { usePinnedNavBar } from './usePinnedNavBar';

function revealFocusedLink({ currentTarget, target }: FocusEvent<HTMLElement>) {
  if (!target.matches(':focus-visible')) return;

  const nav = currentTarget.getBoundingClientRect();
  const link = target.getBoundingClientRect();
  if (link.left < nav.left) {
    currentTarget.scrollLeft += link.left - nav.left;
  } else if (link.right > nav.right) {
    currentTarget.scrollLeft += link.right - nav.right;
  }
}

export type NavBarProps = WithSupportProps<{
  /** Разделы страницы в порядке отображения. */
  items: NavBarItem[];
  /** Идентификатор текущего раздела в управляемом режиме. */
  activeId?: string;
  /** Начальный раздел. По умолчанию выбран первый доступный пункт. */
  defaultActiveId?: string;
  /** Обработчик выбора. Для собственной прокрутки вызови event.preventDefault(). */
  onItemClick?(id: string, event: MouseEvent<HTMLAnchorElement>): void;
  /** Закреплять панель после прокрутки мимо её исходного положения. */
  sticky?: boolean;
  /** Расстояние в пикселях от верхнего края окна до закреплённой панели. */
  topOffset?: number;
  /** CSS-класс панели. */
  className?: string;
}>;

/** Панель якорных ссылок на разделы страницы. */
export function NavBar({
  items,
  activeId,
  defaultActiveId,
  onItemClick,
  sticky = false,
  topOffset = 0,
  className,
  'data-test-id': testId = 'nav-bar',
  ...rest
}: NavBarProps) {
  const { layoutType } = useAdaptiveLayout();
  const [selectedId, select] = useValueControl<string | undefined>({ value: activeId, defaultValue: defaultActiveId });
  const currentId =
    activeId === undefined && !items.some(item => item.id === selectedId)
      ? items.find(item => !item.disabled)?.id
      : selectedId;
  const { hostRef, listRef, position } = usePinnedNavBar(sticky && items.length > 0, topOffset);

  useEffect(() => {
    if (currentId !== selectedId) {
      select(currentId);
    }
  }, [currentId, selectedId, select]);

  function handleSelect(id: string, event: MouseEvent<HTMLAnchorElement>) {
    select(id);
    onItemClick?.(id, event);
  }

  if (!items.length) return null;

  return (
    <div ref={hostRef} className={styles.host}>
      {position && <div aria-hidden className={styles.placeholder} style={{ width: position.contentWidth }} />}
      <nav
        {...extractSupportProps(rest)}
        className={cn(styles.nav, className)}
        data-test-id={testId}
        data-narrow={layoutType === LAYOUT_TYPE.Tablet || layoutType === LAYOUT_TYPE.Mobile || undefined}
        onFocus={revealFocusedLink}
        data-pinned={position ? true : undefined}
        style={position && { top: topOffset, left: position.left, width: position.width }}
      >
        <ul ref={listRef} className={styles.list}>
          {items.map(item => (
            <li key={item.id}>
              <NavBarLink
                item={item}
                selected={currentId === item.id}
                testId={`${testId}__item-${item.id}`}
                onSelect={handleSelect}
              />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
