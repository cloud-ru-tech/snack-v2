import { Counter } from '@ds/counter';
import { Sun } from '@ds/loader';
import { TruncateString } from '@ds/truncate-string';
import { getPolymorphicButtonProps, withInnerRefSupport } from '@ds/utils';
import cn from 'classnames';
import { ElementType, ReactElement } from 'react';

import { TEST_IDS } from '../constants/testIds';
import { ICON_POSITION } from './constants';
import styles from './styles.module.scss';
import { ButtonProps } from './types';
import { getStateLayer, getVariant } from './utils';

export function Button<T extends ElementType = 'button'>({
  className,
  label,
  truncate,
  icon,
  iconPosition = ICON_POSITION.Before,
  appearance = 'primary',
  size = 'm',
  view = 'filled',
  disabled = false,
  loading = false,
  fullWidth = false,
  minWidth = true,
  counter,
  as,
  innerRef,
  ...rest
}: ButtonProps<T>): ReactElement | null {
  const Component: ElementType = as ?? 'button';
  const variant = getVariant({ label, icon, iconPosition });
  const isDisabled = disabled && !loading;
  const hasTruncate = truncate?.variant !== undefined;

  // Бейджем счётчик становится там же, где в макете: у iconAfter и у iconOnly.
  // У icon-only лейбла нет, поэтому iconPosition ни на что не влияет и требовать его нельзя.
  const showCounterAsBadge =
    Boolean(counter) && Boolean(icon) && (variant === 'icon-only' || iconPosition === ICON_POSITION.After);

  // appearance кнопки 'critical' соответствует appearance счётчика 'red'
  // (Counter переименовал critical → red); остальные значения совпадают.
  const mappedCounterAppearance = appearance === 'critical' ? 'red' : appearance;
  const counterAppearance = disabled ? 'neutral' : mappedCounterAppearance;

  const counterNode = counter && !loading && (
    <span className={styles.counterSlot} data-absolute={showCounterAsBadge || undefined} aria-hidden>
      {/* Явный counter.appearance имеет приоритет; иначе наследуется от appearance кнопки. */}
      <Counter {...counter} size='xs' appearance={counter.appearance ?? counterAppearance} />
    </span>
  );

  const iconNode = loading ? <Sun data-test-id={TEST_IDS.buttonSun} /> : icon;
  const labelContent =
    label && hasTruncate ? (
      <TruncateString
        data-test-id={TEST_IDS.buttonTruncateString}
        text={label}
        variant={truncate.variant}
        hideTooltip
      />
    ) : (
      label
    );

  return (
    <Component
      ref={innerRef}
      className={cn(styles.root, className)}
      data-size={size}
      data-appearance={appearance}
      data-view={view}
      data-variant={variant}
      data-disabled={isDisabled || undefined}
      data-loading={loading || undefined}
      data-full-width={fullWidth || undefined}
      data-min-width={(minWidth && !hasTruncate) || undefined}
      data-truncate={hasTruncate ? truncate.variant : undefined}
      data-counter={counter != null || undefined}
      aria-busy={loading ?? undefined}
      {...getPolymorphicButtonProps(Component, rest, { disabled, loading })}
    >
      {view === 'outline' && <span data-border-layer aria-hidden />}
      {view !== 'function' && <span className={styles.stateLayer} aria-hidden data-state={getStateLayer(view)} />}

      <span className={styles.content}>
        {variant === 'icon-only' ? (
          <span className={styles.iconWithCounter} aria-hidden>
            <span className={styles.icon} data-text-opacity>
              {iconNode}
            </span>
            {counterNode}
          </span>
        ) : (
          <>
            {icon && iconPosition === ICON_POSITION.Before && (
              <span className={styles.icon} aria-hidden data-text-opacity>
                {iconNode}
              </span>
            )}

            {label && (
              <span className={styles.label} data-text-opacity>
                {variant === 'label-only' && loading ? <Sun data-test-id={TEST_IDS.buttonSun} /> : labelContent}
              </span>
            )}

            {!showCounterAsBadge && counterNode}

            {icon && iconPosition === ICON_POSITION.After && (
              <span className={styles.iconWithCounter} aria-hidden>
                <span className={styles.icon} data-text-opacity>
                  {iconNode}
                </span>
                {counterNode}
              </span>
            )}
          </>
        )}
      </span>
    </Component>
  );
}

withInnerRefSupport(Button);
