import { MultiCloudSVG } from '@ds/icons/interface/web';
import { ProductCategory, SectionCatalogBlock } from '@ds/site-section';
import { useState } from 'react';

const GROUPS = [
  { id: 'products', title: 'Сервисы', label: 'сервисы', count: 8, maxLength: 4 },
  { id: 'solutions', title: 'Решения', label: 'решения', count: 4, maxLength: 2 },
  { id: 'marketplace', title: 'Маркетплейс', label: 'продукты маркетплейса', count: 6, maxLength: 2 },
];

const CATEGORIES: ProductCategory[] = [
  ['popular', 'Популярное'],
  ['infrastructure', 'Инфраструктура'],
  ['network', 'Сети'],
  ['storage', 'Хранение'],
  ['containers', 'Контейнеры'],
  ['data', 'Платформа данных'],
  ['security', 'Безопасность'],
].map(([id, label]) => ({
  id,
  label,
  list: GROUPS.map(group => ({
    id: group.id,
    title: group.title,
    label: group.label,
    maxLength: group.maxLength,
    moreButton: {
      label: `Ещё ${group.label}`,
      shortLabel: group.id === 'marketplace' ? 'Ещё продукты' : undefined,
      count: group.count - group.maxLength,
      href: `/products/${id}`,
    },
    items: Array.from({ length: group.count }, (_, index) => ({
      title: ['Виртуальные машины', 'Объектное хранилище', 'Облачные базы данных', 'Сеть и балансировка'][index % 4],
      description: 'Облачные сервисы для запуска и развития вашего проекта',
      icon: MultiCloudSVG,
      href: `/products/${id}/${index}`,
      tags: index === 0 ? [{ text: 'Бесплатно', appearance: 'primary' as const }] : undefined,
    })),
  })),
}));

export function SectionCatalog() {
  const [selectedCategory, setSelectedCategory] = useState('popular');

  return (
    <SectionCatalogBlock
      container='new'
      title='Продукты Cloud.ru Evolution'
      description='Каталог сервисов и решений платформы'
      categories={CATEGORIES}
      selectedCategory={CATEGORIES.find(category => category.id === selectedCategory)}
      onCategorySelect={setSelectedCategory}
      footer={[
        { label: 'Все сервисы', href: '/products' },
        { label: 'Marketplace', href: '/marketplace' },
      ]}
    />
  );
}
