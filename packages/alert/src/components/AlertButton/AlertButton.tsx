import { Sun } from '@ds/loader';
import { getPolymorphicButtonProps, withInnerRefSupport } from '@ds/utils';
import cn from 'classnames';
import { ElementType, ReactElement } from 'react';

import { BUTTON_SIZE, BUTTON_VARIANT, TEST_IDS } from '../../constants';
import { ICON_POSITION } from './constants';
import styles from './styles.module.scss';
import { AlertButtonProps } from './types';
import { getVariant } from './utils';

export function AlertButton<T extends ElementType = 'button'>({
  className,
  label,
  icon,
  iconPosition = ICON_POSITION.Before,
  variant: variantProp = BUTTON_VARIANT.OnColor,
  size = BUTTON_SIZE.M,
  disabled = false,
  loading = false,
  as,
  innerRef,
  invertFocusOutlineColor,
  ...rest
}: AlertButtonProps<T>): ReactElement | null {
  const Component: ElementType = as ?? 'button';
  const variant = getVariant({ label, icon, iconPosition });
  const isDisabled = disabled && !loading;

  const iconNode = loading ? <Sun data-test-id={TEST_IDS.alertButtonSun} /> : icon;

  return (
    <Component
      ref={innerRef}
      className={cn(styles.root, className)}
      data-size={size}
      data-view={variantProp}
      data-variant={variant}
      data-disabled={isDisabled || undefined}
      data-loading={loading || undefined}
      data-invert-focus-outline-color={invertFocusOutlineColor || undefined}
      aria-busy={loading ?? undefined}
      {...getPolymorphicButtonProps(Component, rest, { disabled, loading })}
    >
      <span
        className={styles.stateLayer}
        aria-hidden
        data-state={variantProp === 'onColor' ? 'versionOnColor' : 'inversionOnColor'}
      />

      <span className={styles.content}>
        {variant === 'icon-only' ? (
          <>
            <span className={styles.icon} aria-hidden>
              {iconNode}
            </span>
          </>
        ) : (
          <>
            {icon && iconPosition === ICON_POSITION.Before && <span className={styles.icon}>{iconNode}</span>}
            {label && (
              <span className={styles.label}>
                {variant === 'label-only' && loading ? <Sun data-test-id={TEST_IDS.alertButtonSun} /> : label}
              </span>
            )}
            {icon && iconPosition === ICON_POSITION.After && <span className={styles.icon}>{iconNode}</span>}
          </>
        )}
      </span>
    </Component>
  );
}

withInnerRefSupport(AlertButton);
