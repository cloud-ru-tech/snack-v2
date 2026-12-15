import { SearchPrivate, SearchPrivateProps } from '@ds/search-private';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { forwardRef, useState } from 'react';

import { SIZE, TEST_IDS } from '../../constants';
import styles from './styles.module.scss';

export type SearchProps = Omit<SearchPrivateProps, 'onKeyDown' | 'showClearButton'> & {
  /** Деактивирован ли компонент */
  disabled?: boolean;
  /**
   * Наличие фона
   * @default true
   */
  background?: boolean;
  /**
   * Наличие рамки состояния вокруг поля
   * @default true
   */
  outline?: boolean;
};

export const Search = forwardRef<HTMLInputElement, SearchProps>(function Search(
  {
    value,
    onChange,
    onBlur,
    onFocus,
    loading,
    disabled,
    background = true,
    outline = true,
    showSearchIcon,
    afterContent,
    placeholder,
    onSubmit,
    className,
    tabIndex,
    size = SIZE.M,
    inputMode,
    'data-test-id': dataTestId,
    ...rest
  },
  ref,
) {
  const [focusVisible, setFocusVisible] = useState(false);
  const [hover, setHover] = useState(false);

  return (
    <div
      data-test-id={dataTestId}
      className={cn(styles.root, className)}
      data-size={size}
      data-loading={loading || undefined}
      data-disabled={disabled || undefined}
      data-withbackground={background || undefined}
      data-focusvisible={focusVisible}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className={styles.backgroundWrapper}>
        <div
          className={styles.materialLayer}
          data-acrylic-appearance='neutral'
          data-acrylic-level={!loading && (hover || focusVisible) ? '2Level' : '1Level'}
        >
          <div className={styles.acrylic} />
        </div>
        {outline && <div className={styles.borderStateLayer} data-state='borderOnBackground' />}
        <div className={styles.focusLayer} />
      </div>
      <div className={styles.fieldContainer}>
        <SearchPrivate
          data-test-id={TEST_IDS.searchPrivate}
          className={styles.search}
          ref={ref}
          size={size}
          value={value}
          placeholder={placeholder}
          loading={loading}
          disabled={disabled}
          onChange={onChange}
          onFocus={event => {
            setFocusVisible(event.target.matches(':focus-visible'));
            onFocus?.(event);
          }}
          onBlur={event => {
            setFocusVisible(false);
            onBlur?.(event);
          }}
          onSubmit={onSubmit}
          tabIndex={tabIndex}
          inputMode={inputMode}
          showClearButton={!disabled}
          showSearchIcon={showSearchIcon}
          afterContent={afterContent}
          {...extractSupportProps(rest)}
        />
      </div>
    </div>
  );
});
