import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { ACRYLIC_LEVEL, BACKGROUND_PREDEFINED_FILL, backgroundPredefinedFillToAcrylic } from '@ds/materials';
import { Checkbox, SIZE as CHECKBOX_SIZE } from '@ds/toggles';
import { extractSupportProps, getLinkElementProps, withInnerRefSupport } from '@ds/utils';
import cn from 'classnames';
import { ElementType, ReactElement } from 'react';

import { RADIUS, TEST_IDS, VIEW } from '../../constants';
import { CardContext } from '../../context';
import { CardProps } from '../../types';
import styles from './styles.module.scss';

export function Card<T extends ElementType = 'div'>({
  radius = RADIUS.M,
  view = VIEW.Simple,
  backgroundPredefined = BACKGROUND_PREDEFINED_FILL.NeutralBackground1Level,
  disabled = false,
  checked,
  multiSelect = false,
  interactive = true,
  children,
  className,
  as,
  innerRef,
  ...rest
}: CardProps<T>): ReactElement | null {
  const { layoutType } = useAdaptiveLayout();
  const Component: ElementType = as ?? 'div';
  const supportProps = extractSupportProps(rest);
  const { appearance, level } = backgroundPredefinedFillToAcrylic(backgroundPredefined);
  // Disabled по макету теряет уровень подложки — это уровень материала, а не фон поверх акрила.
  const acrylicLevel = disabled ? ACRYLIC_LEVEL.Default : level;

  const polymorphicProps =
    Component === 'a' || typeof Component !== 'string' ? getLinkElementProps(Component, rest, disabled) : rest;

  return (
    <CardContext.Provider value={{ radius, disabled }}>
      <Component
        ref={innerRef}
        className={cn(styles.card, className)}
        data-card
        data-radius={radius}
        data-view={view}
        data-disabled={disabled || undefined}
        data-checked={checked || undefined}
        data-interactive={interactive || undefined}
        data-acrylic-appearance={appearance}
        data-acrylic-level={acrylicLevel}
        tabIndex={interactive && !disabled ? 0 : -1}
        {...supportProps}
        {...polymorphicProps}
      >
        {/* Порядок дочерних узлов важен: среди позиционированных братьев с z-index:auto
            более поздний в DOM рисуется поверх. Сверху вниз painting:
            acrylic (фон) → stateLayer (checked-overlay) → content → outlineBorder → checkBadge.
            Border-слой намеренно после content — Figma `stateLayer/borderOnBackground` лежит
            поверх контента, чтобы рисовался по краю независимо от padding'а content'а. */}
        <span className={styles.acrylic} aria-hidden data-acrylic-background />
        {/* State-layer только для checked: Figma использует activated-filled overlay;
            в unchecked-состоянии stateLayer-слоя нет — hover там идёт через box-shadow. */}
        {interactive && checked && (
          <span className={styles.stateLayer} data-state='activatedOnBackground' aria-hidden />
        )}
        <div className={styles.content}>{children}</div>
        {/* Border-слой (Figma: `stateLayer/borderOnBackground`) — overlay inset:0 поверх content'а;
            цвет переключается по data-view/data-checked родителя (см. styles.module.scss). */}
        {(view === VIEW.Outline || checked) && <span className={styles.outlineBorder} aria-hidden />}
        {checked && multiSelect && (
          <span className={styles.checkWrapper} data-mobile={isMobileLayout(layoutType) || undefined} aria-hidden>
            <Checkbox checked size={CHECKBOX_SIZE.XS} tabIndex={-1} data-test-id={TEST_IDS.checkBadge} />
          </span>
        )}
      </Component>
    </CardContext.Provider>
  );
}

Card.displayName = 'Card';

withInnerRefSupport(Card);
