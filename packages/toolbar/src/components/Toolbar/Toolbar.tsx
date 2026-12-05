import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { Button } from '@ds/button';
import { ChipChoiceRow, FiltersState } from '@ds/chips';
import { UpdateSVG } from '@ds/icons/interface/system';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { useMemo, useRef } from 'react';

import { BulkActions, DataView, FilterButton, MoreActions, Search, Separator } from '../../helperComponents';
import { toolbarLocale } from '../../locale';
import { TEST_IDS } from '../../testIds';
import { useFilters, usePersistState } from './hooks';
import styles from './styles.module.scss';
import { ToolbarProps } from './types';
import { buildMobileOverflowActions } from './utils/buildMobileOverflowActions';
import { extractBulkActionsProps, isBulkActionsProps } from './utils/bulkActions';

export function Toolbar<TState extends FiltersState = Record<string, unknown>>({
  className,
  after,
  pinnedAfter,
  dataView,
  outline = true,
  moreActions,
  onRefresh,
  search,
  filterRow: filterRowProps,
  persist,
  ...rest
}: ToolbarProps<TState>) {
  const { layoutType } = useAdaptiveLayout();
  const { t } = toolbarLocale.useTranslations();
  const supportProps = extractSupportProps(rest);
  const needsBulkActions = isBulkActionsProps(rest);
  const isMobile = isMobileLayout(layoutType);
  const containerWrapperRef = useRef<HTMLDivElement>(null);

  const { filterButton, filterRow } = useFilters<TState>({ filterRow: filterRowProps });

  usePersistState({ persist, filter: filterRow?.value, search: search?.value });

  const mobileOverflowActions = useMemo(
    () =>
      isMobile
        ? buildMobileOverflowActions({
            onRefresh,
            after,
            moreActions,
            refreshLabel: t('refresh'),
          })
        : undefined,
    [isMobile, onRefresh, after, moreActions, t],
  );

  const effectiveMoreActions = isMobile ? mobileOverflowActions : moreActions;
  const showMoreActionsMenu = Boolean(effectiveMoreActions?.length);
  const showRefreshButton = Boolean(onRefresh) && !isMobile;
  const showAfterSlot = Boolean(pinnedAfter) || (!isMobile && Boolean(after));
  const hasLeftSideElements = showRefreshButton;
  const showDataView = Boolean(dataView?.show);
  const hasRightSideElements = Boolean(showAfterSlot || showDataView || showMoreActionsMenu || filterRowProps);

  const showSeparatorAfterExtra = Boolean(showAfterSlot && (showDataView || filterButton || showMoreActionsMenu));

  return (
    <div
      className={styles.containerWrapper}
      ref={containerWrapperRef}
      {...supportProps}
      data-test-id={supportProps['data-test-id'] ?? TEST_IDS.main}
    >
      <div className={cn(styles.container, className)} data-acrylic-appearance='neutral' data-acrylic-level='1Level'>
        <div className={styles.acrylic} aria-hidden />

        {outline && <div className={styles.border} aria-hidden />}

        <div className={styles.content}>
          {hasLeftSideElements && (
            <div className={styles.beforeSearch}>
              <Button
                view='function'
                appearance='neutral'
                icon={<UpdateSVG />}
                size='m'
                className={styles.updateButton}
                onClick={onRefresh}
                data-test-id={TEST_IDS.refreshButton}
              />
            </div>
          )}

          {hasLeftSideElements && <Separator />}

          <div className={styles.searchWrapper}>{search && <Search data-test-id={TEST_IDS.search} {...search} />}</div>

          {hasRightSideElements && (
            <>
              <Separator />

              {showAfterSlot && (
                <div data-test-id={TEST_IDS.after} className={styles.slot}>
                  {pinnedAfter}
                  {!isMobile && after}
                </div>
              )}

              {showSeparatorAfterExtra && <Separator />}

              {showDataView && dataView && (
                <div data-test-id={TEST_IDS.dataView} className={styles.slot}>
                  <DataView
                    data-test-id={dataView['data-test-id']}
                    value={dataView.value}
                    defaultValue={dataView.defaultValue}
                    onChange={dataView.onChange}
                    items={dataView.items}
                  />
                </div>
              )}

              {filterButton && (
                <div className={styles.slot}>
                  <FilterButton {...filterButton} />
                </div>
              )}

              {showMoreActionsMenu && effectiveMoreActions && (
                <div className={styles.slot}>
                  <MoreActions data-test-id={TEST_IDS.droplist} moreActions={effectiveMoreActions} />
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {filterRow && <ChipChoiceRow<TState> {...filterRow} size='s' data-test-id={TEST_IDS.filterRow} />}

      {needsBulkActions && (
        <BulkActions
          data-test-id={TEST_IDS.toolbarBulkActions}
          {...extractBulkActionsProps(rest)}
          resizingContainerRef={containerWrapperRef}
        />
      )}
    </div>
  );
}
