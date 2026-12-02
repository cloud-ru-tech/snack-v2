import cn from 'classnames';
import { Children, cloneElement, createElement, Fragment, isValidElement, ReactNode } from 'react';
import { isValidElementType } from 'react-is';

import { CardFeatureIcon, CardFeatureIconComponent } from '../../types';

function isIconComponent(icon: CardFeatureIcon): icon is CardFeatureIconComponent {
  return isValidElementType(icon);
}

function applyIconClassName(content: ReactNode, className: string): ReactNode {
  return Children.map(content, child => {
    if (!isValidElement<{ className?: string; children?: ReactNode }>(child)) {
      return child;
    }

    if (child.type === Fragment) {
      return cloneElement(child, undefined, applyIconClassName(child.props.children, className));
    }

    return cloneElement(child, { className: cn(child.props.className, className) });
  });
}

export function isFeatureIconDecorative(icon: CardFeatureIcon): boolean {
  if (Array.isArray(icon)) {
    return icon.every(isFeatureIconDecorative);
  }

  if (icon && typeof icon === 'object' && 'src' in icon) {
    return !icon.alt?.trim();
  }

  if (isValidElement<{ alt?: string; 'aria-label'?: string; 'aria-labelledby'?: string; children?: ReactNode }>(icon)) {
    if (icon.type === Fragment) {
      return Children.toArray(icon.props.children).every(isFeatureIconDecorative);
    }

    return !(icon.props.alt?.trim() || icon.props['aria-label'] || icon.props['aria-labelledby']);
  }

  return true;
}

// Для обратной совместимости с текущим каталогом сайта поддерживаются URL, объект { src, alt },
// компонент иконки и готовый React-элемент.
export function renderFeatureIcon(icon: CardFeatureIcon, size: number, className: string): ReactNode {
  if (typeof icon === 'string') {
    return createElement('img', { src: icon, alt: '', className });
  }

  if (icon && typeof icon === 'object' && 'src' in icon) {
    return createElement('img', { src: icon.src, alt: icon.alt ?? '', className });
  }

  if (isIconComponent(icon)) {
    return createElement(icon, { size, className });
  }

  return applyIconClassName(icon, className);
}
