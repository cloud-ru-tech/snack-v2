import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { memo, useMemo } from 'react';

import { TEST_IDS } from '../../constants';
import { Size, TagRowItemInner } from '../../types';
import { TagList } from '../TagList';
import { TagMore } from '../TagMore';
import { useTagRowMeasurements } from './hooks';
import styles from './styles.module.scss';

type TagRowTruncatedProps = {
  items: TagRowItemInner[];
  rowLimit: number;
  moreButtonLabel?: string;
  size: Size;
  className?: string;
  onItemRemove?(item: string): void;
};

function TagRowTruncatedInner({
  items,
  rowLimit,
  size,
  moreButtonLabel = '',
  className,
  onItemRemove,
  ...rest
}: TagRowTruncatedProps) {
  const { rowRef, buttonRef, measurements } = useTagRowMeasurements(items, size);
  const [visibleTags, hiddenTags] = useMemo(() => {
    const newVisibleTags: TagRowItemInner[] = [];
    const newHiddenTags: TagRowItemInner[] = [];
    if (!measurements) return [newVisibleTags, newHiddenTags];
    const { maxWidth, moreButtonWidth, gapWidth, measuredTags } = measurements;

    let rowWidth = 0;
    let rowCount = 1;
    let rowItems = 0;

    const allTagsFit = measuredTags.every(({ width }) => {
      const nextWidth = rowWidth + (rowItems ? gapWidth : 0) + width;
      if (rowItems && nextWidth > maxWidth) {
        rowCount++;
        rowWidth = width;
        rowItems = 1;
      } else {
        rowWidth = nextWidth;
        rowItems++;
      }
      return rowCount <= rowLimit && width <= maxWidth;
    });

    rowWidth = 0;
    rowCount = 1;
    rowItems = 0;

    measuredTags.forEach(({ item, width }) => {
      if (allTagsFit) {
        newVisibleTags.push(item);
        return;
      }

      let nextWidth = rowWidth + (rowItems ? gapWidth : 0) + width;
      if (rowCount < rowLimit && rowItems && nextWidth > maxWidth) {
        rowCount++;
        rowWidth = 0;
        rowItems = 0;
        nextWidth = width;
      }

      if (rowCount > rowLimit || (rowCount === rowLimit && nextWidth + gapWidth + moreButtonWidth > maxWidth)) {
        rowCount = rowLimit + 1;
        newHiddenTags.push(item);
        return;
      }

      rowWidth = nextWidth;
      rowItems++;
      newVisibleTags.push(item);
    });

    return [newVisibleTags, newHiddenTags];
  }, [measurements, rowLimit]);

  return (
    <div className={cn(styles.wrapper, className)} {...extractSupportProps(rest)} data-size={size}>
      <div className={styles.hiddenRow} ref={rowRef} data-size={size}>
        <TagList items={items} size={size} onItemRemove={onItemRemove} />
      </div>
      <div className={styles.hiddenMoreButton}>
        <TagMore items={items} text={moreButtonLabel} size={size} buttonRef={buttonRef} />
      </div>
      <div className={styles.visibleRow} data-size={size} data-test-id={TEST_IDS.tagRow.visibleTagsWrapper}>
        <TagList items={visibleTags} size={size} onItemRemove={onItemRemove} />
        {hiddenTags.length > 0 && (
          <TagMore items={hiddenTags} text={moreButtonLabel} size={size} onItemRemove={onItemRemove} />
        )}
      </div>
    </div>
  );
}

export const TagRowTruncated = memo(TagRowTruncatedInner);
