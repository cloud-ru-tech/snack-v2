import { CardFeatureContentProps } from '@ds/site-card-feature';

export type SectionBenefitsItem = CardFeatureContentProps & {
  /** Уникальный идентификатор преимущества. Сохраняйте его при обновлении и перестановке карточек. */
  id: string;
};

export type SectionBenefitsColumns = 1 | 2 | 3 | 4;

export type SectionBenefitsLayoutPresets = {
  desktop?: { columns: SectionBenefitsColumns };
  desktopSmall?: { columns: SectionBenefitsColumns };
  tablet?: { columns: 1 | 2 };
  mobile?: { columns: 1 | 2 };
};
