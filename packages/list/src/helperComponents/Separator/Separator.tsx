import { Button } from '@ds/button';
import { Divider, VARIANT } from '@ds/divider';
import { TruncateString, TruncateStringProps } from '@ds/truncate-string';
import { extractSupportProps } from '@ds/utils';
import { CSSProperties, ForwardedRef, MouseEvent, ReactNode, RefObject, useMemo } from 'react';

import type { ListItemSupportProps } from '../../components/Items/types';
import { useCollapseLevelContext, useNewListContext } from '../../components/Lists/contexts';
import { TEST_IDS } from '../../constants';
import { listLocale } from '../../locale';
import { stopPropagation } from '../../utils';
import styles from './styles.module.scss';

export type SeparatorProps = ListItemSupportProps & {
  label?: string;
  /** Слот иконки слева от label. */
  beforeContent?: ReactNode;
  truncate?: {
    variant?: TruncateStringProps['variant'];
  };
  groupVariant?: 'subtitle' | 'subtitleTertiary';
  divider?: boolean;
  selectButton?: {
    onClick?(e: MouseEvent<HTMLElement>): void;
    indeterminate?: boolean;
    checked?: boolean;
    itemRef?: ForwardedRef<HTMLElement>;
    label?: string;
  };
};

export function Separator({
  label,
  beforeContent,
  truncate,
  divider,
  groupVariant = 'subtitleTertiary',
  selectButton,
  ...rest
}: SeparatorProps) {
  const { size = 'm', groupItemRender } = useNewListContext();
  const { level = 0 } = useCollapseLevelContext();

  const supportProps = extractSupportProps(rest);
  const { t } = listLocale.useTranslations();

  const selectButtonJSX = useMemo(() => {
    if (!selectButton) {
      return null;
    }

    const { onClick, checked, itemRef, label } = selectButton;

    return (
      <span className={styles.selectButton} data-size={size}>
        <Button
          view='function'
          appearance='neutral'
          size={size}
          tabIndex={0}
          data-test-id={TEST_IDS.bulkSelectButton}
          onClick={(e: MouseEvent<HTMLElement>) => {
            onClick?.(e);
            e.preventDefault();
            e.stopPropagation();
          }}
          onFocus={stopPropagation}
          innerRef={itemRef as RefObject<HTMLButtonElement>}
          label={label ?? (checked ? t('groupSelectButton.reset') : t('groupSelectButton.select'))}
        />
      </span>
    );
  }, [selectButton, size, t]);

  if (groupItemRender && (label || divider)) {
    return (
      <>
        {groupItemRender({
          ...supportProps,
          label,
          beforeContent,
          truncate,
          groupVariant,
          divider,
          selectButton,
          selectButtonNode: selectButtonJSX,
          size,
          level,
        })}
      </>
    );
  }

  const dividerRow = divider ? (
    <div {...(!label && supportProps)} className={styles.dividerRow} data-size={size}>
      <Divider
        data-test-id={TEST_IDS.separatorDivider}
        variant={label && groupVariant === 'subtitleTertiary' ? VARIANT.Thin : VARIANT.Regular}
      />
    </div>
  ) : null;

  if (!label) {
    return dividerRow ?? (Object.keys(supportProps).length ? <div {...supportProps} /> : null);
  }

  return (
    <div {...supportProps} className={styles.groupHeader}>
      {dividerRow}
      <div
        className={styles.separatorWithLabel}
        data-size={size}
        data-level-one={level === 1 || undefined}
        data-level-more-one={level > 1 || undefined}
        style={{ '--level': level } as CSSProperties}
      >
        <div className={styles.contentWrapper}>
          {beforeContent && (
            <span className={styles.centeredWrapper} aria-hidden>
              {beforeContent}
            </span>
          )}

          <div className={styles.textWrapper}>
            <div className={styles.textContent}>
              <span className={styles.headline} data-group-variant={groupVariant}>
                <TruncateString
                  data-test-id={TEST_IDS.separatorTruncateString}
                  variant={truncate?.variant}
                  text={label}
                  maxLines={1}
                />
              </span>
            </div>

            {selectButtonJSX}
          </div>
        </div>
      </div>
    </div>
  );
}
