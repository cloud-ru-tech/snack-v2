import { MouseEvent } from 'react';

import type { NavBarProps } from '../../NavBar';
import styles from '../../styles.module.scss';
import { NavBarItem } from '../../types';

type NavBarLinkProps = {
  item: NavBarItem;
  selected: boolean;
  testId: string;
  onSelect: NonNullable<NavBarProps['onItemClick']>;
};

export function NavBarLink({ item: { id, label, icon, disabled }, selected, testId, onSelect }: NavBarLinkProps) {
  const props = {
    className: styles.item,
    'data-test-id': testId,
    'aria-current': selected ? ('location' as const) : undefined,
  };
  const content = (
    <>
      <span
        className={styles.stateLayer}
        data-state={selected ? 'activatedOnBackground' : 'emptyNeutralOnBackground'}
      />
      <span className={styles.label}>{label}</span>
      {icon && (
        <span className={styles.icon} aria-hidden>
          {icon}
        </span>
      )}
    </>
  );

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    onSelect(id, event);
  }

  return disabled ? (
    <span {...props} role='link' aria-disabled data-disabled>
      {content}
    </span>
  ) : (
    <a {...props} href={`#${encodeURIComponent(id)}`} onClick={handleClick}>
      {content}
    </a>
  );
}
