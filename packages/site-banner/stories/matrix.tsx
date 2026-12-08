import { AdaptiveProvider, LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { BANNER_APPEARANCE, BANNER_TYPE, BannerAppearance, BannerType } from '@ds/site-banner';
import { BRAND, ChildThemeProvider, DENSITY, PLATFORM } from '@ds/theme';
import { ReactNode } from 'react';

import { StoryTable } from '#storybook/components';

import { ACCENT_APPEARANCES, LAYOUTS } from './fixtures';
import styles from './styles.module.scss';

const DESKTOP_CELL: Record<BannerType, string> = {
  [BANNER_TYPE.Primary]: styles.primaryDesktopCell,
  [BANNER_TYPE.Secondary]: styles.secondaryDesktopCell,
  [BANNER_TYPE.Tertiary]: styles.tertiaryCell,
};

/** Класс ячейки с шириной варианта Figma для типа баннера и раскладки. */
export function getCellClassName(type: BannerType, layoutType: LayoutType): string {
  if (layoutType === LAYOUT_TYPE.Mobile) {
    return styles.mobileCell;
  }

  if (layoutType === LAYOUT_TYPE.Tablet && type !== BANNER_TYPE.Tertiary) {
    return styles.tabletCell;
  }

  return DESKTOP_CELL[type];
}

type LayoutCellProps = {
  type: BannerType;
  layoutType: LayoutType;
  children: ReactNode;
};

export function LayoutCell({ type, layoutType, children }: LayoutCellProps) {
  const isTablet = layoutType === LAYOUT_TYPE.Tablet;
  const platform = isTablet || layoutType === LAYOUT_TYPE.Mobile ? PLATFORM.WebMobile : PLATFORM.WebDesktop;

  return (
    <AdaptiveProvider layoutType={layoutType}>
      <ChildThemeProvider
        value={{ brand: BRAND.SiteGreen, platform, density: isTablet ? DENSITY.Compact : DENSITY.Comfort }}
        className={getCellClassName(type, layoutType)}
      >
        {children}
      </ChildThemeProvider>
    </AdaptiveProvider>
  );
}

type LayoutAndAppearanceProps = {
  type: BannerType;
  renderBanner(appearance: BannerAppearance): ReactNode;
};

export function LayoutAndAppearance({ type, renderBanner }: LayoutAndAppearanceProps) {
  return (
    <>
      <StoryTable
        cellAlign='start'
        sectionTitle={`layoutType, appearance=${BANNER_APPEARANCE.Decor}`}
        firstColumnHeader='layoutType'
        columnHeaders={[BANNER_APPEARANCE.Decor]}
        rows={LAYOUTS.map(layoutType => ({
          variantLabel: layoutType,
          cells: [
            <LayoutCell key={layoutType} type={type} layoutType={layoutType}>
              {renderBanner(BANNER_APPEARANCE.Decor)}
            </LayoutCell>,
          ],
        }))}
      />
      <StoryTable
        cellAlign='start'
        sectionTitle={`Appearance, layoutType=${LAYOUT_TYPE.Desktop}`}
        firstColumnHeader='appearance'
        columnHeaders={[LAYOUT_TYPE.Desktop]}
        rows={ACCENT_APPEARANCES.map(appearance => ({
          variantLabel: appearance,
          cells: [
            <LayoutCell key={appearance} type={type} layoutType={LAYOUT_TYPE.Desktop}>
              {renderBanner(appearance)}
            </LayoutCell>,
          ],
        }))}
      />
    </>
  );
}
