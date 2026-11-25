import {
  Children,
  cloneElement,
  createElement,
  Fragment,
  isValidElement,
  JSXElementConstructor,
  ReactNode,
} from 'react';

export type IconComponent = JSXElementConstructor<{
  /** Размер иконки в пикселях. */
  size?: number;
  /** CSS-класс иконки. */
  className?: string;
}>;

export type IconImage = {
  /** Адрес изображения, которое заменяет иконку. */
  src: string;
  /** Текстовое описание изображения для скринридера. */
  alt?: string;
};

export type IconSource = ReactNode | IconComponent | IconImage;

export function isIconComponent<Props>(
  icon: ReactNode | JSXElementConstructor<Props>,
): icon is JSXElementConstructor<Props> {
  if (typeof icon === 'function') return true;
  if (!icon || typeof icon !== 'object' || !('$$typeof' in icon)) return false;

  return (
    icon.$$typeof === Symbol.for('react.memo') ||
    icon.$$typeof === Symbol.for('react.forward_ref') ||
    icon.$$typeof === Symbol.for('react.lazy')
  );
}

function applyIconProps(element: ReactNode, size: number | undefined, className?: string): ReactNode {
  if (!isValidElement<{ className?: string; size?: number; children?: ReactNode }>(element)) return element;

  if (element.type === Fragment) {
    if (!className) return element;
    const children = Children.map(element.props.children, child => applyIconProps(child, size, className));
    return cloneElement(element, undefined, children);
  }

  const resize = size !== undefined && typeof element.type !== 'string';
  if (!resize && !className) return element;

  return cloneElement(element, {
    ...(resize && { size }),
    ...(className && { className: element.props.className ? `${element.props.className} ${className}` : className }),
  });
}

export function isIconDecorative(icon: IconSource): boolean {
  if (Array.isArray(icon)) {
    return icon.every(isIconDecorative);
  }

  if (icon && typeof icon === 'object' && 'src' in icon) {
    return !icon.alt?.trim();
  }

  if (isValidElement<{ alt?: string; 'aria-label'?: string; 'aria-labelledby'?: string; children?: ReactNode }>(icon)) {
    if (icon.type === Fragment) {
      return Children.toArray(icon.props.children).every(isIconDecorative);
    }

    return !(icon.props.alt?.trim() || icon.props['aria-label'] || icon.props['aria-labelledby']);
  }

  return true;
}

export function renderIcon(
  icon: IconSource,
  size: number,
  options?: {
    /** CSS-класс иконки. Добавляется к классам переданного элемента. */
    className?: string;
    /** Передаёт size и в готовый JSX-элемент компонента иконки. */
    resizeElement?: boolean;
  },
): ReactNode {
  const className = options?.className;
  if (typeof icon === 'string') {
    return createElement('img', { src: icon, alt: '', width: size, height: size, className });
  }

  if (icon && typeof icon === 'object' && 'src' in icon) {
    return createElement('img', { src: icon.src, alt: icon.alt ?? '', width: size, height: size, className });
  }

  if (isIconComponent(icon)) {
    return createElement(icon, { size, className });
  }

  const elementSize = options?.resizeElement ? size : undefined;
  return className
    ? Children.map(icon, child => applyIconProps(child, elementSize, className))
    : applyIconProps(icon, elementSize);
}
