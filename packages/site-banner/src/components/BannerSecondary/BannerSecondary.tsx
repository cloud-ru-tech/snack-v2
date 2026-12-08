import { BACKGROUND_PREDEFINED_FILL } from '@ds/materials';

import { BANNER_APPEARANCE, BANNER_TYPE } from '../../constants';
import { BannerBody, BaseBanner } from '../../helperComponents';
import { BannerButton, BannerCommonProps } from '../../types';

export type BannerSecondaryProps = BannerCommonProps & {
  /** Кнопки: первая — основная (filled), вторая — дополнительная (outline). */
  buttons?: [BannerButton, BannerButton?];
};

export function BannerSecondary({
  title,
  description,
  img,
  buttons,
  appearance = BANNER_APPEARANCE.Decor,
  background = BACKGROUND_PREDEFINED_FILL.NeutralBackground,
  ...rest
}: BannerSecondaryProps) {
  return (
    <BaseBanner {...rest} type={BANNER_TYPE.Secondary} appearance={appearance} background={background}>
      <BannerBody
        type={BANNER_TYPE.Secondary}
        appearance={appearance}
        title={title}
        description={description}
        buttons={buttons}
        img={img}
      />
    </BaseBanner>
  );
}
