import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { BANNER_APPEARANCE, BannerAppearance, BannerButton, BannerErid, BannerTag } from '@ds/site-banner';

import bannerImage from '../demos/assets/banner-image.jpg?url';
import { TEST_IDS } from './testIds';

export const TITLE = 'Облачные сервисы для бизнеса';
export const DESCRIPTION = 'Инфраструктура, данные и AI в одном облаке. Подключение за несколько минут.';

/** Локальное изображение 16:10 для визуальных тестов. */
export const SAMPLE_IMAGE = bannerImage;

export const TAGS: BannerTag[] = [
  { label: 'Акция действует до 31.12.2026' },
  {
    label: 'Только для юрлиц и ИП',
    appearance: 'violet',
    tip: <span data-test-id={TEST_IDS.tagTip}>Предложение для организаций и индивидуальных предпринимателей</span>,
  },
];

export const PRIMARY_BUTTON: BannerButton = { label: 'Подключить', href: '#connect' };
export const SECONDARY_BUTTON: BannerButton = { label: 'Узнать больше', href: '#details', target: '_blank' };

export const ERID: BannerErid = {
  tip: 'ООО «Облако», erid: 2SDnjdLmZ1k',
};

/** Appearance, кроме дефолтного `decor`: цвет не зависит от раскладки, поэтому снимаются на desktop. */
export const ACCENT_APPEARANCES: BannerAppearance[] = [BANNER_APPEARANCE.Brand, BANNER_APPEARANCE.Dark];

export const LAYOUTS: LayoutType[] = [LAYOUT_TYPE.Desktop, LAYOUT_TYPE.Tablet, LAYOUT_TYPE.Mobile];
