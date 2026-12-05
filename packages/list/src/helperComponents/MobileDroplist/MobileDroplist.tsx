import { BottomSheet, SNAP_POINTS_PRESET } from '@ds/bottom-sheet';
import { usePortalContext } from '@ds/portal-context';
import { useValueControl } from '@ds/utils';
import { cloneElement, isValidElement, MouseEvent, useMemo, useRef, useState } from 'react';

import { Item, ItemId, NextListItem, ReorderItem } from '../../components/Items';
import { OnChangeHandler } from '../../components/Lists/contexts';
import { useDroplistSearch } from '../../components/Lists/Droplist/useDroplistSearch';
import { List, ReorderableList } from '../../components/Lists/List';
import { BaseDroplistProps, MobileDroplistProps } from '../../components/Lists/types';
import { TEST_IDS } from '../../constants';
import styles from './MobileDroplist.module.scss';
import { buildLevelItems, nextListOption, resolveItemByPath } from './utils';

/**
 * Mobile-вариант `Droplist`: рендерит `List` (в переданном `size`) внутри `BottomSheet` из `@ds/bottom-sheet`.
 * Триггер (`children`) клонируется для открытия sheet'а по клику/Enter/Space. `next-list`-айтемы на mobile
 * не открывают вложенный popover, а навигируют внутри sheet'а (drill-down): клик уводит на уровень
 * вложенного списка, в шапке появляется его заголовок и кнопка «назад». Internal — наружу не реэкспортится;
 * рендерится адаптивным `Droplist` на `layoutType='mobile'`.
 */
export function MobileDroplist({
  items,
  selection,
  alwaysShowSearch,
  open: openProp,
  onOpenChange,
  children,
  search,
  label,
  actionButton,
  slotAfterTitle,
  onBackButtonClick,
  virtualized,
  closeDroplistOnItemClick,
  scroll,
  container,
  closeOnPopstate,
  size,
  snapPoints,
  // `footer` уводим в sticky-футер `BottomSheet` (кнопки действия прилипают к низу sheet'а, а не
  // скроллятся вместе со списком). `header` + `headerDivider` / `footerDivider` НЕ деструктурируем —
  // они уходят в `...rest` на корневой `List` (он рендерит шапку и её divider).
  // `onItemsReorder` — только на корне: drill-down `next-list` ортогонален дереву `SimpleItem`.
  footer,
  onItemsReorder,
  withDividers,
  listRef,
  ...rest
}: MobileDroplistProps) {
  const portalContext = usePortalContext();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [open = false, setIsOpen] = useValueControl({ value: openProp, onChange: onOpenChange });

  const visibleSearch = useDroplistSearch(search, alwaysShowSearch, open, items, rest.pinTop, rest.pinBottom);

  // Стек заходов во вложенные next-list'ы: индексный путь от корня на каждый уровень.
  // Пустой — корневой уровень. Хранится путь, а не сам айтем: айтемы пересобираются на каждом
  // рендере, и сохранённая копия оставила бы открытый sheet в устаревшем состоянии.
  const [path, setPath] = useState<number[][]>([]);

  const handleClose = () => {
    setIsOpen(false);
    setPath([]);
  };

  const handleSelectionChange: OnChangeHandler<ItemId | ItemId[]> = value => {
    if (selection?.mode !== 'multiple' && closeDroplistOnItemClick) {
      handleClose();
    }

    if (selection?.mode === 'multiple' && Array.isArray(value)) {
      selection.onChange?.(value);
      return;
    }

    if (selection?.mode !== 'multiple' && !Array.isArray(value)) {
      selection?.onChange?.(value);
    }
  };

  let listSelection: BaseDroplistProps['selection'];

  if (selection) {
    listSelection = { ...selection, onChange: handleSelectionChange };
  }

  const closeOnClick = Boolean(closeDroplistOnItemClick && !selection);

  const trigger = useMemo(() => {
    const handleOpen = () => setIsOpen(true);

    if (isValidElement(children)) {
      return cloneElement(children, {
        onClick: (event: MouseEvent<HTMLElement>) => {
          children.props.onClick?.(event);
          handleOpen();
        },
      } as Partial<typeof children.props>);
    }

    if (typeof children === 'function') {
      const element = children({
        onKeyDown: event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleOpen();
          }
        },
      });

      if (isValidElement(element)) {
        return cloneElement(element, {
          onClick: (event: MouseEvent<HTMLElement>) => {
            element.props.onClick?.(event);
            handleOpen();
          },
        } as Partial<typeof element.props>);
      }

      return element;
    }

    return (
      <span
        role='button'
        tabIndex={0}
        data-test-id={TEST_IDS.mobileDroplistTrigger}
        onClick={handleOpen}
        onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleOpen();
          }
        }}
      >
        {children}
      </span>
    );
  }, [children, setIsOpen]);

  const containerRef = portalContext.current ?? undefined;

  // Каскад sheet'ов: корень + по одному sheet'у на каждый заход в next-list. Каждый накладывается
  // поверх предыдущего (свой backdrop), а не заменяет его содержимое. Назад — закрывает верхний.
  const sheets = [{ source: items, title: label, item: undefined as NextListItem | undefined }].concat(
    path.map(indexPath => {
      const item = resolveItemByPath(items, indexPath);

      return { source: item?.items ?? [], title: nextListOption(item), item };
    }),
  );

  return (
    <>
      {trigger}
      {sheets.map(({ source, title, item }, levelIndex) => {
        const isRoot = levelIndex === 0;
        // Режим переупорядочивания (`onItemsReorder`) — только корень: дерево
        // `SimpleItem`/`SimpleGroupItem` не проходит через `buildLevelItems` (там `Item[]`
        // и drill-down `next-list`).
        const reorderRoot = Boolean(isRoot && onItemsReorder);
        const levelItems = reorderRoot
          ? undefined
          : buildLevelItems(
              source as Item[],
              relativePath =>
                setPath(prev => [...prev.slice(0, levelIndex), [...(prev[levelIndex - 1] ?? []), ...relativePath]]),
              handleClose,
              closeOnClick,
            );
        // Поиск/виртуализация/footer/actions — только на корне; sublists всегда статичны по контенту.
        const searchable = isRoot && Boolean(visibleSearch);
        const expanded = searchable || (isRoot && virtualized);

        const scrollable = isRoot && (virtualized || scroll);

        const listCommonProps = {
          selection: listSelection,
          size,
          search: isRoot ? visibleSearch : undefined,
          loading: isRoot ? undefined : item?.loading,
          dataError: isRoot ? undefined : item?.dataError,
          dataFiltered: isRoot ? undefined : item?.dataFiltered,
          noDataState: rest.noDataState,
          noResultsState: rest.noResultsState,
          errorDataState: rest.errorDataState,
          // Оболочки строк/групп и contentRender нужны на каждом уровне drill-down, не только на корне.
          contentRender: rest.contentRender,
          itemRender: rest.itemRender,
          groupItemRender: rest.groupItemRender,
          marker: rest.marker,
          ...(isRoot ? rest : null),
          // Контролируемые scroll-пропсы идут после `...rest`, чтобы их не перебило значениями
          // с десктопа. В sheet'е список заполняет body и скроллится внутри себя (`sheetScroll`,
          // height:100%); фиксированный desktop-cap `limitedScrollHeight` (max-height 384px) не
          // применяется — иначе на full-height sheet под ограниченным списком остаётся пустое место.
          // `className` (dropDownClassName) — desktop-popover ширина; в sheet'е список full-width.
          className: undefined,
          scrollRef: scrollable ? scrollRef : undefined,
          scroll: scrollable || undefined,
          limitedScrollHeight: false as const,
          scrollContainerClassName: scrollable ? styles.sheetScroll : undefined,
        };

        const content = (
          <div
            className={styles.listWrapper}
            data-test-id={isRoot ? TEST_IDS.mobileDroplistRoot : undefined}
            data-fill={scrollable || undefined}
          >
            {reorderRoot && onItemsReorder ? (
              <ReorderableList
                data-test-id={TEST_IDS.mobileDroplistReorderableList}
                {...listCommonProps}
                items={items as ReorderItem[]}
                onItemsReorder={onItemsReorder}
                ref={isRoot ? listRef : undefined}
              />
            ) : (
              <List
                data-test-id={TEST_IDS.mobileDroplistList}
                {...listCommonProps}
                items={levelItems ?? []}
                virtualized={isRoot && virtualized}
                ref={isRoot ? listRef : undefined}
              />
            )}
          </div>
        );

        // Уход с уровня вверх по стеку (для глубже-корня sheet'ов).
        const popLevel = () => setPath(prev => prev.slice(0, levelIndex - 1));
        // «Назад»: на корне — только явный `onBackButtonClick` (иначе back-стрелки нет — корневой
        // droplist закрывается свайпом / backdrop'ом, как в легаси); глубже — снять верхний sheet.
        const handleBack = isRoot ? onBackButtonClick : popLevel;

        return (
          <BottomSheet
            data-test-id={TEST_IDS.mobileDroplistBottomSheet}
            key={isRoot ? 'root' : String(item?.id ?? levelIndex)}
            // Потребительский `container` (portal-override) приоритетнее `PortalContext` — как на desktop.
            container={container?.current ?? containerRef}
            open={isRoot ? open : true}
            // Dismiss (backdrop / swipe / Esc): на корне — закрыть весь droplist; глубже — вернуться на уровень вверх,
            // как ждёт пользователь на mobile (а не закрывать всю цепочку разом).
            onClose={isRoot ? handleClose : popLevel}
            withDividers={withDividers}
            title={title}
            onBackButtonClick={handleBack}
            actionButton={isRoot ? actionButton : undefined}
            slotAfterTitle={isRoot ? slotAfterTitle : undefined}
            content={content}
            footer={isRoot ? footer : undefined}
            snapPoints={expanded ? SNAP_POINTS_PRESET.full : snapPoints}
            closeOnPopstate={closeOnPopstate ?? true}
          />
        );
      })}
    </>
  );
}
