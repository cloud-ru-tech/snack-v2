import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { Button } from '@ds/button';
import { InfoOutlineSVG } from '@ds/icons/interface/product';
import { CollapseVerticalSVG, ExpandVerticalSVG, StarFilledSVG, StarSVG } from '@ds/icons/interface/system';
import { Tooltip, TooltipProps, TRIGGER } from '@ds/tooltip';
import { DataTestIdProps, preventEventDefault, preventEventDefaultAndPropagation } from '@ds/utils';
import cn from 'classnames';
import { MouseEvent, ReactElement, RefObject, useCallback, useEffect, useRef, useState } from 'react';

import { TEST_IDS, TOOLTIP_HOVER_DELAY_OPEN_MS, VISIBILITY_STRATEGY } from '../../constants';
import { cardPredefinedLocale } from '../../locale';
import { FavoriteProps, VisibilityStrategy } from '../../types';
import styles from './styles.module.scss';

type TooltipType = 'info' | 'favorite' | 'expandable';

export type CardActionsSurfaceProps = {
  /**
   * Формат отображения действий: всегда или при наведении и фокусе
   * @default 'hover'
   */
  actionsVisibility?: VisibilityStrategy;
  /** Кнопка info с тултипом */
  tooltip?: Omit<TooltipProps, 'children'> &
    DataTestIdProps & {
      buttonRef?: RefObject<HTMLButtonElement>;
    };
  /** Кнопка «Избранное» */
  favorite?: FavoriteProps &
    DataTestIdProps & {
      buttonRef?: RefObject<HTMLButtonElement>;
    };
  /** Кнопка раскрытия */
  expandable?: {
    value: boolean;
    onClick(): void;
    buttonRef?: RefObject<HTMLButtonElement>;
  };
  /** CSS-класс корневого элемента */
  className?: string;
  /** Callback, вызываемый при открытии тултипа */
  onTooltipOpenChange?(isOpen: boolean): void;
};

export function CardActionsSurface({
  actionsVisibility = VISIBILITY_STRATEGY.hover,
  tooltip,
  favorite,
  expandable,
  className,
  onTooltipOpenChange,
}: CardActionsSurfaceProps): ReactElement | null {
  const { t } = cardPredefinedLocale.useTranslations();

  const [visibleTooltip, setVisibleTooltip] = useState<TooltipType | undefined>(undefined);
  const rootRef = useRef<HTMLDivElement>(null);
  const { layoutType } = useAdaptiveLayout();
  const isMobile = isMobileLayout(layoutType);

  const tooltipTrigger =
    tooltip?.trigger ??
    (actionsVisibility === VISIBILITY_STRATEGY.always ? TRIGGER.Click : TRIGGER.HoverAndFocusVisible);

  const getHandleTooltipOpenChange = useCallback(
    (tooltipType: TooltipType) => (isOpen: boolean) => {
      // Отложенное открытие floating-ui срабатывает и после ухода курсора с панели — его пропускаем.
      if (isOpen && tooltipTrigger !== TRIGGER.Click && !rootRef.current?.matches(':hover, :focus-within')) {
        return;
      }

      setVisibleTooltip(isOpen ? tooltipType : undefined);
      onTooltipOpenChange?.(isOpen);
    },
    [onTooltipOpenChange, tooltipTrigger],
  );

  useEffect(() => {
    if (isMobile && visibleTooltip === 'favorite') {
      getHandleTooltipOpenChange('favorite')(false);
    }
  }, [getHandleTooltipOpenChange, isMobile, visibleTooltip]);

  if (!tooltip && !favorite && !expandable) {
    return null;
  }

  const handleExpandButtonClick = (e: MouseEvent<HTMLButtonElement>) => {
    preventEventDefaultAndPropagation(e);
    expandable?.onClick();
  };

  const handleFavoriteClick = (e: MouseEvent<HTMLButtonElement>) => {
    preventEventDefaultAndPropagation(e);
    favorite?.onChange?.(!favorite.checked);
  };

  // safePolygon держит подсказку открытой и над соседней карточкой — закрываем при уходе с панели.
  const handleMouseLeave = () => {
    if (!visibleTooltip || tooltipTrigger === TRIGGER.Click) {
      return;
    }

    setVisibleTooltip(undefined);
    onTooltipOpenChange?.(false);
  };

  const { buttonRef: tooltipButtonRef, 'data-test-id': tooltipTestId, ...tooltipProps } = tooltip ?? {};
  const favoriteLabel = favorite?.checked ? t('actions.favoriteRemove') : t('actions.favoriteAdd');
  const favoriteButton = favorite?.enabled && (
    <Button
      as='span'
      role='button'
      aria-label={favoriteLabel}
      aria-pressed={Boolean(favorite.checked)}
      size='m'
      appearance='neutral'
      view='simple'
      icon={favorite.checked ? <StarFilledSVG /> : <StarSVG />}
      onClick={handleFavoriteClick}
      className={styles.favorite}
      innerRef={favorite.buttonRef}
      tabIndex={-1}
      data-test-id={favorite['data-test-id']}
      data-checked={favorite.checked || undefined}
    />
  );

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      ref={rootRef}
      onClick={preventEventDefaultAndPropagation}
      onMouseLeave={handleMouseLeave}
      className={cn(styles.root, className)}
      data-actions-visibility={actionsVisibility}
    >
      {tooltip && (
        <Tooltip
          data-test-id={TEST_IDS.cardActionsSurfaceTipTooltip}
          {...tooltipProps}
          open={visibleTooltip === 'info'}
          onOpenChange={getHandleTooltipOpenChange('info')}
          tip={tooltip.tip}
          trigger={tooltipTrigger}
          hoverDelayOpen={TOOLTIP_HOVER_DELAY_OPEN_MS}
          triggerClassName={styles.tooltipTrigger}
        >
          {/* Кнопки действий — `as='span'` внутри интерактивной карточки (вложенный `<button>` невалиден),
              поэтому роль и доступное имя проставляем руками. */}
          <Button
            as='span'
            role='button'
            aria-label={t('actions.info')}
            size='m'
            appearance='neutral'
            view='simple'
            icon={<InfoOutlineSVG />}
            tabIndex={-1}
            onClick={preventEventDefault}
            innerRef={tooltipButtonRef}
            data-test-id={tooltipTestId ?? TEST_IDS.infoButton}
          />
        </Tooltip>
      )}

      {favoriteButton && !isMobile ? (
        <Tooltip
          data-test-id={TEST_IDS.cardActionsSurfaceFavoriteLabelTooltip}
          tip={favoriteLabel}
          trigger={tooltipTrigger}
          triggerClassName={styles.tooltipTrigger}
          hoverDelayOpen={TOOLTIP_HOVER_DELAY_OPEN_MS}
          open={visibleTooltip === 'favorite'}
          onOpenChange={getHandleTooltipOpenChange('favorite')}
        >
          {favoriteButton}
        </Tooltip>
      ) : (
        favoriteButton
      )}

      {expandable && (
        <Tooltip
          data-test-id={TEST_IDS.cardActionsSurfaceTooltip}
          tip={expandable.value ? t('actions.collapse') : t('actions.expand')}
          trigger={tooltipTrigger}
          triggerClassName={styles.tooltipTrigger}
          hoverDelayOpen={TOOLTIP_HOVER_DELAY_OPEN_MS}
          open={visibleTooltip === 'expandable'}
          onOpenChange={getHandleTooltipOpenChange('expandable')}
        >
          <Button
            data-test-id={TEST_IDS.cardActionsSurfaceExpandButton}
            as='span'
            role='button'
            aria-expanded={expandable.value}
            size='m'
            appearance='neutral'
            view='simple'
            icon={expandable.value ? <CollapseVerticalSVG /> : <ExpandVerticalSVG />}
            onClick={handleExpandButtonClick}
            className={styles.expandButton}
            innerRef={expandable.buttonRef}
            tabIndex={-1}
          />
        </Tooltip>
      )}
    </div>
  );
}
