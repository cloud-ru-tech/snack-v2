import { BACKGROUND_PREDEFINED_FILL } from '@ds/materials';

import { BANNER_APPEARANCE, BANNER_TYPE } from '../../constants';
import { BannerBody, BannerTags, BaseBanner } from '../../helperComponents';
import { BannerButton, BannerCommonProps, BannerTag } from '../../types';

export type BannerPrimaryProps = BannerCommonProps & {
  /** Теги над заголовком. */
  tags?: BannerTag[];
  /** Кнопки: первая — основная (filled), вторая — дополнительная (outline). */
  buttons?: [BannerButton, BannerButton?];
};

export function BannerPrimary({
  title,
  description,
  img,
  tags,
  buttons,
  appearance = BANNER_APPEARANCE.Decor,
  background = BACKGROUND_PREDEFINED_FILL.NeutralBackground,
  ...rest
}: BannerPrimaryProps) {
  return (
    <BaseBanner {...rest} type={BANNER_TYPE.Primary} appearance={appearance} background={background}>
      <BannerBody
        type={BANNER_TYPE.Primary}
        appearance={appearance}
        top={tags && tags.length > 0 ? <BannerTags tags={tags} /> : undefined}
        title={title}
        description={description}
        buttons={buttons}
        img={img}
      />
    </BaseBanner>
  );
}
