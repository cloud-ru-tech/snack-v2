import { ValueOf, WithSupportProps } from '@ds/utils';

import type { SECTION_COLORS } from './constants';

export type SectionColor = ValueOf<typeof SECTION_COLORS>;

export type CardLeadingItem = WithSupportProps<{
  /** Значение достижения, например «№1» или «15». Выводится перед label; пустая строка оставляет в заголовке только label. */
  value: string;
  /** Подпись после значения, например «на рынке AI». */
  label: string;
  /** Пояснение под заголовком карточки, например название исследования. */
  description: string;
  /** Адрес иллюстрации достижения. Изображение сохраняет пропорции и считается декоративным. */
  image: string;
}>;
