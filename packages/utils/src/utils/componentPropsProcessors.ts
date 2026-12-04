import { AriaAttributes, ElementType, HTMLAttributes, KeyboardEventHandler } from 'react';

import { isVerticalArrowKey } from './keyboard';
import { preventEventDefault, preventEventDefaultAndPropagation } from './preventEvent';

const DATA_TEST_REGEXP = /^data-test-/;
const DATA_AND_ARIA_REGEXP = /^(data|aria)-/;

function excludeProps<T extends Record<string, unknown>>(props: T, regexp: RegExp) {
  return Object.keys(props)
    .filter(prop => !prop.match(regexp))
    .reduce(
      (nextProps, prop) => ({
        ...nextProps,
        [prop]: props[prop],
      }),
      {},
    );
}

function extractProps<T extends Record<string, unknown>>(props: T, regex: RegExp) {
  return Object.keys(props).reduce(
    (nextProps, prop) => {
      if (prop.match(regex)) nextProps[prop] = props[prop];

      return nextProps;
    },
    {} as Record<string, unknown>,
  );
}

export type WithSupportProps<T> = {
  'data-test-id'?: string;
} & AriaAttributes &
  T;

/**
 * Функция для исключения вспомогательных свойств (data-test-id & aria-*)
 * @function helper
 */
export function excludeSupportProps<T extends Record<string, unknown>>(props: T) {
  return excludeProps(props, DATA_AND_ARIA_REGEXP) as Omit<T, `data-${string}` | `aria-${string}`>;
}

/**
 * Функция для отбора свойства data-test-id
 * @function helper
 */
export function extractDataTestProps<T extends Record<string, unknown>>(props: T) {
  return extractProps(props, DATA_TEST_REGEXP) as Pick<T, `data-test-${string}`>;
}

/**
 * Функция для отбора вспомогательных свойств (data-test-id & aria-*)
 * @function helper
 */
export function extractSupportProps<T extends Record<string, unknown>>(props: T) {
  return extractProps(props, DATA_AND_ARIA_REGEXP) as Pick<T, Extract<keyof T, `data-${string}` | `aria-${string}`>>;
}

function getAnchorAttributes({ href, role, target }: Record<string, unknown>, inactive: boolean) {
  return {
    href: inactive ? undefined : (href ?? '#'),
    role: role ?? (inactive ? 'link' : undefined),
    rel: target === '_blank' ? 'noopener noreferrer' : undefined,
  };
}

/**
 * Возвращает пропсы нативной или пользовательской ссылки. При disabled отменяет переход,
 * исключает ссылку из порядка табуляции и отключает обработчики клика.
 * @function helper
 */
export function getLinkElementProps(element: ElementType, props: Record<string, unknown>, disabled: boolean) {
  const result = element === 'a' ? { ...props, ...getAnchorAttributes(props, disabled) } : props;
  if (!disabled) return result;

  return {
    ...result,
    'aria-disabled': true,
    tabIndex: -1,
    onClickCapture: undefined,
    onClick: preventEventDefault,
    onAuxClickCapture: undefined,
    onAuxClick: preventEventDefault,
  };
}

const inactiveButtonProps = {
  'aria-disabled': true,
  onClickCapture: preventEventDefaultAndPropagation,
  onClick: preventEventDefaultAndPropagation,
  onAuxClickCapture: preventEventDefaultAndPropagation,
};

function guardActivationKeys(
  handlesArrowKeys: boolean,
  onCapture?: KeyboardEventHandler<HTMLElement>,
): KeyboardEventHandler<HTMLElement> {
  return event => {
    if (event.key === 'Enter' || event.key === ' ' || (handlesArrowKeys && isVerticalArrowKey(event.key))) {
      preventEventDefaultAndPropagation(event);
      return;
    }
    onCapture?.(event);
  };
}

/**
 * Возвращает пропсы для рендера кнопки как `<button>`, `<a>` или пользовательского компонента.
 * Блокирует активацию при disabled или loading и сохраняет фокус на нативной кнопке во время загрузки.
 * @function helper
 */
export function getPolymorphicButtonProps(
  element: ElementType,
  props: Record<string, unknown> & Pick<HTMLAttributes<HTMLElement>, 'onKeyDownCapture' | 'onKeyUpCapture'>,
  { disabled, loading }: { disabled: boolean; loading: boolean },
): Record<string, unknown> {
  const inactive = disabled || loading;
  const handlesArrowKeys = Boolean(props.onKeyDown || props.onKeyUp || props.onKeyDownCapture || props.onKeyUpCapture);
  const result = inactive
    ? {
        ...props,
        ...inactiveButtonProps,
        onKeyDownCapture: guardActivationKeys(handlesArrowKeys, props.onKeyDownCapture),
        onKeyUpCapture: guardActivationKeys(handlesArrowKeys, props.onKeyUpCapture),
      }
    : props;

  if (element === 'button') {
    // Во время загрузки кнопка сохраняет фокус. Обработчик отменяет и нативную отправку формы.
    return { ...result, type: props.type ?? 'button', disabled: disabled && !loading };
  }

  if (element === 'a') {
    return {
      ...result,
      ...getAnchorAttributes(props, inactive),
      tabIndex: props.tabIndex ?? (inactive ? 0 : undefined),
    };
  }

  return result;
}
