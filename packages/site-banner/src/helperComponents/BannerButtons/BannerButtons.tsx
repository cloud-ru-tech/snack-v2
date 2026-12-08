import { VIEW } from '@ds/button';

import { TEST_IDS } from '../../constants';
import { BannerButton } from '../../types';
import { resolveBannerButton } from '../../utils';
import { BannerActionButton } from '../BannerActionButton';
import styles from './styles.module.scss';

export type BannerButtonsProps = {
  /** Основная кнопка (filled). */
  primary: BannerButton;
  /** Дополнительная кнопка (outline). */
  secondary?: BannerButton;
  /** Кнопки на всю ширину, столбиком. */
  fullWidth: boolean;
};

export function BannerButtons({ primary, secondary, fullWidth }: BannerButtonsProps) {
  const primaryButton = resolveBannerButton(primary);
  const secondaryButton = resolveBannerButton(secondary);

  if (!primaryButton && !secondaryButton) {
    return null;
  }

  return (
    <div className={styles.buttons} data-full-width={fullWidth || undefined}>
      {primaryButton && (
        <BannerActionButton
          button={primaryButton}
          view={VIEW.Filled}
          fullWidth={fullWidth}
          testId={TEST_IDS.buttonPrimary}
        />
      )}
      {secondaryButton && (
        <BannerActionButton
          button={secondaryButton}
          view={VIEW.Outline}
          fullWidth={fullWidth}
          testId={TEST_IDS.buttonSecondary}
        />
      )}
    </div>
  );
}
