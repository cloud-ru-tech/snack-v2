import { LOADER_SIZE, Spinner } from '@ds/loader';
import { useUncontrolledProp } from '@ds/utils';
import cn from 'classnames';
import { useState } from 'react';

import { MODE, NATIVE_INPUT_SUFFIX, SIZE } from '../../constants';
import { TEST_IDS } from '../../constants/testIds';
import { ToggleProps } from '../../types';
import { getVisualStateAttributes } from '../../utils';
import styles from './styles.module.scss';

export type RadioProps = ToggleProps;

const SPINNER_SIZE_MAP = {
  [SIZE.XS]: LOADER_SIZE.XS,
  [SIZE.S]: LOADER_SIZE.S,
};

export function Radio({
  inputRef,
  'data-test-id': dataTestId,
  checked: checkedProp,
  defaultChecked,
  onChange,
  onBlur,
  onFocus,
  disabled = false,
  loading = false,
  className,
  size = SIZE.S,
  ...otherProps
}: RadioProps) {
  const [checked, setChecked] = useUncontrolledProp(checkedProp, Boolean(defaultChecked), onChange);
  const [focusVisible, setFocusVisible] = useState(false);

  const stateDataAttributes = getVisualStateAttributes({
    loading,
    disabled,
    checked,
  });

  return (
    <span
      className={cn(styles.root, className)}
      role={MODE.Radio}
      data-size={size}
      {...stateDataAttributes}
      data-test-id={dataTestId || undefined}
    >
      <div className={styles.container}>
        <div className={styles.framing} {...stateDataAttributes} data-focusvisible={focusVisible || undefined}>
          <div className={styles.backgroundStateLayer} data-state='emptyNeutralOnBackground' />
          <div className={styles.flag}>
            {loading ? (
              <Spinner data-test-id={TEST_IDS.radioSpinner} size={SPINNER_SIZE_MAP[size]} className={styles.spinner} />
            ) : (
              <div className={styles.surface} {...stateDataAttributes} data-text-opacity={checked || undefined} />
            )}
          </div>
        </div>

        {!loading && (
          <input
            {...otherProps}
            data-test-id={dataTestId ? `${dataTestId}${NATIVE_INPUT_SUFFIX}` : undefined}
            ref={inputRef}
            type={MODE.Radio}
            className={styles.inputPrivate}
            checked={checked}
            disabled={disabled}
            onChange={e => setChecked(e.target.checked)}
            onFocus={event => {
              setFocusVisible(event.target.matches(':focus-visible'));
              onFocus?.(event);
            }}
            onBlur={event => {
              setFocusVisible(false);
              onBlur?.(event);
            }}
          />
        )}
      </div>
    </span>
  );
}
