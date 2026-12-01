import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';

import { Size, TagRowItemInner } from '../../types';
import { TagList } from '../TagList';
import styles from './styles.module.scss';

type TagRowSimpleProps = {
  items: TagRowItemInner[];
  size: Size;
  onItemRemove?(item: string): void;
  className?: string;
};

export function TagRowSimple({ items, size, onItemRemove, className, ...rest }: TagRowSimpleProps) {
  return (
    <div className={cn(styles.tagRowSimpleWrapper, className)} {...extractSupportProps(rest)} data-size={size}>
      <TagList items={items} size={size} onItemRemove={onItemRemove} />
    </div>
  );
}
