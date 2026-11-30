import { PresentSVG } from '@ds/icons/interface/web';
import { LEADING } from '@ds/site-card-feature';
import { SectionBenefitsItem } from '@ds/site-section';
import { TabsSegmentedItem } from '@ds/site-tabs-segmented';

export const TITLE = 'Преимущества';
export const DESCRIPTION = 'Что вы получаете, выбирая наш продукт';

// Только данные: компоненты иконок добавляются при рендере и не сериализуются в Controls.
export const ITEMS: SectionBenefitsItem[] = Array.from({ length: 9 }, (_, index) => ({
  id: `benefit-${index + 1}`,
  title: 'Заголовок',
  description: 'Описание преимущества для примера длины строки',
  tag: { label: 'Бесплатно', appearance: 'blue' },
}));

export const CARD_VARIANTS: SectionBenefitsItem[] = [
  { id: 'information', title: 'Миграция', description: 'Помощь специалистов', tag: { label: 'Бесплатно' } },
  { id: 'number', leading: LEADING.Number, number: 24, title: 'Часа на связи', tag: { label: 'Поддержка' } },
  { id: 'product', leading: LEADING.None, title: 'Облачная платформа', tags: [{ label: 'IaaS' }, { label: 'PaaS' }] },
];

export function withStoryIcons(items: SectionBenefitsItem[], showIcons: boolean): SectionBenefitsItem[] {
  return items.map(item =>
    item.leading && item.leading !== LEADING.Icon
      ? item
      : { ...item, icon: showIcons ? (item.icon ?? PresentSVG) : undefined },
  );
}

export const TABS: TabsSegmentedItem[] = Array.from({ length: 5 }, (_, index) => ({
  value: `category-${index + 1}`,
  label: `Название таба ${index + 1}`,
}));
