import { isMobileLayout, LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { Fragment, isValidElement, ReactNode } from 'react';

import { BANNER_TYPE } from './constants';
import { BannerButton, BannerType } from './types';

const LINK_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);

function getBannerHref(href: string | undefined) {
  if (typeof href !== 'string' || !href.trim()) {
    return undefined;
  }

  try {
    const url = new URL(href, 'https://example.org');

    return LINK_PROTOCOLS.has(url.protocol) ? href.trim() : undefined;
  } catch {
    return undefined;
  }
}

export function resolveBannerButton(button?: BannerButton): BannerButton | undefined {
  if (typeof button?.label !== 'string' || !button.label.trim()) {
    return undefined;
  }

  const href = getBannerHref(button.href);
  const onClick = typeof button.onClick === 'function' ? button.onClick : undefined;

  return href || onClick ? { ...button, href, onClick } : undefined;
}

export function hasBannerTip(tip: ReactNode): boolean {
  if (Array.isArray(tip)) {
    return tip.some(hasBannerTip);
  }

  if (isValidElement<{ children?: ReactNode }>(tip) && tip.type === Fragment) {
    return hasBannerTip(tip.props.children);
  }

  return tip != null && typeof tip !== 'boolean' && (typeof tip !== 'string' || Boolean(tip.trim()));
}

/** Кнопки на всю ширину: у primary / secondary на tablet и mobile, у tertiary — только на mobile. */
export function isFullWidthButtons(type: BannerType, layoutType: LayoutType): boolean {
  if (type === BANNER_TYPE.Tertiary) {
    return isMobileLayout(layoutType);
  }

  return layoutType === LAYOUT_TYPE.Tablet || isMobileLayout(layoutType);
}
