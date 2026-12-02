import { CategoryElement, ProductCategory, SectionCatalogBlockProps } from '@ds/site-section';

import styles from './styles.module.scss';

export const TITLE = 'Продукты Cloud.ru Evolution';
export const DESCRIPTION = 'Каталог сервисов и решений платформы';

export const LIST: CategoryElement[] = [
  { id: 'products', title: 'Сервисы', label: 'сервисы', count: 12, maxLength: 4 },
  { id: 'solutions', title: 'Решения', label: 'решения', count: 6, maxLength: 2 },
  { id: 'marketplace', title: 'Маркетплейс', label: 'продукты маркетплейса', count: 6, maxLength: 2 },
].map(({ id, title, label, count, maxLength }) => ({
  id,
  title,
  label,
  maxLength,
  moreButton: {
    label: `Ещё ${label}`,
    shortLabel: id === 'marketplace' ? 'Ещё продукты' : undefined,
    count: count - maxLength,
    href: `/${id}`,
  },
  items: Array.from({ length: count }, (_, index) => ({
    title: 'Заголовок',
    description: 'Описание продукта',
    icon: <span className={styles.productIcon} />,
    tags: [{ text: 'Бесплатно', appearance: 'primary' as const }],
    href: `#${id}-${index}`,
    'data-test-id': `card-${id}-${index}`,
  })),
}));

export const CATEGORIES: ProductCategory[] = [
  { id: 'popular', label: 'Популярное' },
  { id: 'infrastructure', label: 'Инфраструктура' },
  { id: 'network', label: 'Сети' },
  { id: 'storage', label: 'Хранение и резервное копирование' },
  { id: 'containers', label: 'Контейнеры' },
  { id: 'data', label: 'Платформа данных' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'security', label: 'Безопасность' },
  { id: 'management', label: 'Управление и администрирование' },
].map(category => ({
  ...category,
  list: category.id === 'popular' ? LIST : LIST.slice(0, 1),
}));

export const FOOTER: SectionCatalogBlockProps['footer'] = [
  { label: 'Все сервисы', href: '/products', 'data-test-id': 'all-services' },
  { label: 'Marketplace', href: '/marketplace' },
];
