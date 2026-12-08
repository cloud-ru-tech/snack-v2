import { useAdaptiveLayout } from '@ds/adaptive';
import { BACKGROUND_PREDEFINED_FILL } from '@ds/materials';

import { BANNER_APPEARANCE, BANNER_TYPE } from '../../constants';
import { BannerButtons, BannerMedia, BannerTitle, BaseBanner } from '../../helperComponents';
import { BannerButton, BannerCommonProps } from '../../types';
import { isFullWidthButtons } from '../../utils';
import styles from './styles.module.scss';

export type BannerTertiaryProps = BannerCommonProps & {
  /** Кнопка действия. */
  button?: BannerButton;
};

export function BannerTertiary({
  title,
  description,
  img,
  button,
  appearance = BANNER_APPEARANCE.Decor,
  background = BACKGROUND_PREDEFINED_FILL.NeutralBackground,
  ...rest
}: BannerTertiaryProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <BaseBanner {...rest} type={BANNER_TYPE.Tertiary} appearance={appearance} background={background}>
      {img && <BannerMedia type={BANNER_TYPE.Tertiary} src={img} />}
      <div className={styles.info} data-layout-type={layoutType} data-has-media={Boolean(img) || undefined}>
        <BannerTitle type={BANNER_TYPE.Tertiary} appearance={appearance} title={title} description={description} />
      </div>
      {button && <BannerButtons primary={button} fullWidth={isFullWidthButtons(BANNER_TYPE.Tertiary, layoutType)} />}
    </BaseBanner>
  );
}
