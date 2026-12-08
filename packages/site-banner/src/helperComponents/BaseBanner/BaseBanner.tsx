import { useAdaptiveLayout } from '@ds/adaptive';
import { BACKGROUND_PREDEFINED_FILL, backgroundPredefinedFillToAcrylic } from '@ds/materials';
import { ChildThemeProvider, COLOR_SCHEME, ThemeAppearance } from '@ds/theme';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode } from 'react';

import { BANNER_APPEARANCE } from '../../constants';
import { BannerCommonProps, BannerType } from '../../types';
import { hasBannerTip } from '../../utils';
import { BannerErid } from '../BannerErid';
import styles from './styles.module.scss';

export type BaseBannerProps = Omit<BannerCommonProps, 'title' | 'description' | 'img' | 'appearance' | 'background'> &
  Required<Pick<BannerCommonProps, 'appearance' | 'background'>> & {
    /** Тип баннера: раскладка и состав слотов. */
    type: BannerType;
    children: ReactNode;
  };

const DARK_THEME: Partial<ThemeAppearance> = { colorScheme: COLOR_SCHEME.Dark };
const EMPTY_THEME: Partial<ThemeAppearance> = {};

export function BaseBanner({ type, appearance, background, erid, id, className, children, ...rest }: BaseBannerProps) {
  const { layoutType } = useAdaptiveLayout();
  const acrylic =
    backgroundPredefinedFillToAcrylic(background) ??
    backgroundPredefinedFillToAcrylic(BACKGROUND_PREDEFINED_FILL.NeutralBackground);
  const hasErid = erid && hasBannerTip(erid.tip);

  return (
    <ChildThemeProvider
      value={appearance === BANNER_APPEARANCE.Dark ? DARK_THEME : EMPTY_THEME}
      className={styles.theme}
    >
      <div
        // Support-пропсы раньше служебных data-атрибутов: `data-type` из данных потребителя не перебьёт раскладку.
        {...extractSupportProps(rest)}
        id={id}
        className={cn(styles.root, className)}
        data-type={type}
        data-appearance={appearance}
        data-layout-type={layoutType}
        data-has-erid={hasErid || undefined}
      >
        {appearance === BANNER_APPEARANCE.Decor && (
          <span
            className={styles.background}
            data-acrylic-appearance={acrylic.appearance}
            data-acrylic-level={acrylic.level}
            aria-hidden
          >
            <span className={styles.acrylic} />
          </span>
        )}
        {children}
        {hasErid && <BannerErid tip={erid.tip} />}
      </div>
    </ChildThemeProvider>
  );
}
