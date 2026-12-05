import { Tag } from '../../components/Tag';
import { SIZE, TEST_IDS } from '../../constants';
import { Size, TagRowItemInner } from '../../types';
import styles from './styles.module.scss';

type TagListProps = {
  items: TagRowItemInner[];
  size?: Size;
  onItemRemove?(item: string): void;
};

type OnDeleteHandler = () => void;

function renderTag(size: Size, handleRemoveItem?: (item: TagRowItemInner) => OnDeleteHandler) {
  return function TagRowItem(item: TagRowItemInner) {
    return (
      <div key={item.id ?? item.label} className={styles.tagWrapper}>
        <Tag
          data-test-id={TEST_IDS.tagListTag}
          size={size}
          {...(item.href ? {} : { onDelete: handleRemoveItem?.(item) })}
          {...item}
        />
      </div>
    );
  };
}

export function TagList({ items, size = SIZE.S, onItemRemove }: TagListProps) {
  const handleRemoveItem = onItemRemove ? (item: TagRowItemInner) => () => onItemRemove(item.label) : undefined;

  return <>{items.map(renderTag(size, handleRemoveItem))}</>;
}
