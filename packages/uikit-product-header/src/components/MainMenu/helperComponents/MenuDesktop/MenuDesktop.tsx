import { Divider } from '@ds/divider';
import { DrawerCustom } from '@ds/drawer';
import { Scroll } from '@ds/scroll';
import { useCallback, useEffect, useMemo } from 'react';

import { TEST_IDS } from '../../../../constants';
import { MainMenuDndContext, useMainMenuDnd } from '../../hooks/useMainMenuDnd';
import { useMenuItems } from '../../hooks/useMenuItems';
import { MainMenuProps } from '../../types';
import { buildServicesById } from '../../utils';
import { Content } from '../Content';
import { Favorites } from '../Favorites';
import { MenuBottom } from '../MenuBottom';
import { MenuHeaderBrand } from '../MenuHeaderBrand';
import { MountAnimation } from '../MountAnimation';
import { Search } from '../Search';
import { MENU_WIDTH_DEFAULT, MENU_WIDTH_MIN } from './constants';
import styles from './styles.module.scss';

export function MenuDesktop({
  open = false,
  setOpen,
  settingItems,
  platformGroups,
  segments,
  segmentPrefs,
  activeSegmentId,
  onActiveSegmentChange,
  onSegmentOrderChange,
  onSegmentExpandedChange,
  onToggleAllGroupsExpanded,
  onSegmentServiceClick,
  favorite,
  search,
  preferences,
  logo,
  rightTop,
  leftTop,
  leftBottom,
  defaultWidth = MENU_WIDTH_DEFAULT,
  onWidthChangeEnd,
  draggerTooltip,
  loading,
}: MainMenuProps) {
  const { scrollRef, searchRef, resultItems } = useMenuItems({
    segments,
    search,
    platformGroups,
  });

  const hasSearch = Boolean(search);

  useEffect(() => {
    if (!open || !hasSearch) {
      return;
    }

    // Панель Drawer'а фокусирует себя сама при открытии (см. useDrawerFocusTrap) —
    // rAF нужен, чтобы наш фокус на поле поиска применился уже после этого.
    const frameId = requestAnimationFrame(() => {
      searchRef.current?.focus();
    });

    return () => cancelAnimationFrame(frameId);
  }, [open, hasSearch, searchRef]);

  // `segments !== undefined` — сигнал «каталог вообще используется» (консьюмер без сегментов
  // никогда не передаёт проп, и `loading` в этом случае к правой панели не относится). Пока
  // сегменты используются, `loading` держит панель смонтированной на время ответа бэка — иначе
  // `Content` не успевает показать свой skeleton (он монтируется только когда данные уже пришли),
  // и между "ничего" и карточками на кадр проскакивает пустое состояние «нет данных».
  const isNeedRightBlock = useMemo(
    () => segments !== undefined && (loading || segments.some(segment => segment.items.length > 0)),
    [segments, loading],
  );

  const hasBottomItems = Boolean(settingItems?.length) || Boolean(leftBottom);

  const allServiceGroups = useMemo(() => segments?.flatMap(segment => segment.items) ?? [], [segments]);

  const servicesById = useMemo(() => buildServicesById(allServiceGroups), [allServiceGroups]);

  const mainMenuDnd = useMainMenuDnd({
    favorite,
    servicesById,
    showDescription: preferences?.showDescription.value ?? false,
  });

  const handleCloseDrawer = useCallback(() => {
    setOpen?.(false);
  }, [setOpen]);

  const menu = (
    <div className={styles.menu}>
      <div className={styles.menuHeader}>
        <MenuHeaderBrand logo={logo} onClose={handleCloseDrawer} className={styles.menuHeaderBrand} />

        {isNeedRightBlock && search && (
          <>
            <Divider data-test-id={TEST_IDS.menuDesktopDivider} orientation='vertical' />
            <Search {...search} ref={searchRef} />
          </>
        )}
      </div>
      <Divider data-test-id={TEST_IDS.menuDesktopDivider} />

      <div className={styles.menuBody}>
        <MountAnimation className={styles.left} data-test-id={TEST_IDS.mainMenu.left} type='slide-right'>
          {leftTop && <div className={styles.leftTop}>{leftTop}</div>}
          {isNeedRightBlock && favorite && <Favorites favorite={favorite} servicesById={servicesById} />}

          {hasBottomItems && <MenuBottom settingItems={settingItems} leftBottom={leftBottom} />}
        </MountAnimation>

        {isNeedRightBlock && (
          <>
            <MountAnimation data-test-id={TEST_IDS.menuDesktopMountAnimation} type='fade-in'>
              <Divider data-test-id={TEST_IDS.menuDesktopDivider} orientation='vertical' />
            </MountAnimation>

            {/* Анимация появления перенесена с панели на группы (см. `SortableGroup`, `appear`): transform
                на обёртке с сотнями карточек делает её отдельным слоем и рвёт анимацию тяжёлым маунтом. */}
            <div className={styles.right} data-test-id={TEST_IDS.mainMenu.right}>
              <Scroll
                data-test-id={TEST_IDS.menuDesktopScroll}
                paddingAbsolute
                className={styles.scroll}
                ref={scrollRef}
                barHideStrategy='never'
                overflow={{ x: 'hidden' }}
              >
                <Content
                  className={styles.rightContent}
                  searchValue={search?.value}
                  rightTop={rightTop}
                  favorite={favorite}
                  segments={segments}
                  searchGroups={resultItems}
                  segmentPrefs={segmentPrefs}
                  activeSegmentId={activeSegmentId}
                  onActiveSegmentChange={onActiveSegmentChange}
                  onSegmentOrderChange={onSegmentOrderChange}
                  onSegmentExpandedChange={onSegmentExpandedChange}
                  onSegmentServiceClick={onSegmentServiceClick}
                  onToggleAllGroupsExpanded={onToggleAllGroupsExpanded}
                  preferences={preferences}
                  loading={loading}
                />
              </Scroll>
            </div>
          </>
        )}
      </div>
    </div>
  );

  return (
    <DrawerCustom
      open={open}
      onClose={handleCloseDrawer}
      width={isNeedRightBlock ? 'm' : 's'}
      position='left'
      className={styles.drawer}
      rootClassName={styles.drawerRoot}
      data-test-id={TEST_IDS.mainMenu.drawer}
      data-small={!isNeedRightBlock || undefined}
      disableMotions
      showButtonClosed={false}
      resizable={
        isNeedRightBlock
          ? {
              min: MENU_WIDTH_MIN,
              max: 'full',
              default: defaultWidth,
              onResizeEnd: onWidthChangeEnd,
              draggerTooltip,
            }
          : undefined
      }
    >
      {isNeedRightBlock ? <MainMenuDndContext {...mainMenuDnd}>{menu}</MainMenuDndContext> : menu}
    </DrawerCustom>
  );
}
