import { useAdaptiveLayout } from '@ds/adaptive';
import {
  AgentBackupSVG,
  BackupSVG,
  ContainerAppsSVG,
  EvolutionComputeSVG,
  ManagedKubernetesSVG,
  ManagedPostgreSqlSVG,
} from '@ds/icons/services';
import {
  ProductStatsColumn,
  ProductStatsColumnProps,
  SectionProduct,
  SectionProductsCategory,
  SectionProductsProps,
} from '@ds/site-section';

import styles from './styles.module.scss';

export const TITLE = 'Продукты Cloud.ru';
export const DESCRIPTION = 'IaaS, PaaS и ML сервисы, предоставляемые по конкурентным ценам';

export const TARIFF: ProductStatsColumnProps = {
  price: '1 774,81 ₽',
  period: 'В месяц с НДС',
  load: 'Средняя нагрузка',
  resources: [
    { label: '4 GB RAM', value: 60 },
    { label: 'До 10% vCPU', value: 20 },
    { label: '2 vCPU', value: 20 },
    { label: '30 GB NVMe', value: 80 },
  ],
};

export const LONG_TARIFF: ProductStatsColumnProps = {
  price: '123 456 789,99 ₽',
  period: 'В месяц с НДС при индивидуальной конфигурации ресурсов',
  load: 'Нагрузка с очень длинным описанием',
  resources: [{ label: 'РесурсСОченьДлиннымНепрерывнымНазванием', value: 80 }],
};

export const ITEMS: SectionProduct[] = [
  ManagedPostgreSqlSVG,
  BackupSVG,
  ManagedKubernetesSVG,
  ContainerAppsSVG,
  AgentBackupSVG,
  EvolutionComputeSVG,
].map((Icon, index) => ({
  id: `product-${index + 1}`,
  title: `Название продукта ${index + 1}`,
  description: 'Короткое описание продукта для примера длины строки',
  icon: <Icon />,
  href: `#product-${index + 1}`,
}));

function FeaturedTariffs() {
  const { layoutType } = useAdaptiveLayout();

  return (
    <div className={styles.tariffs} data-layout-type={layoutType}>
      {Array.from({ length: 3 }, (_, index) => (
        <ProductStatsColumn key={index} {...TARIFF} />
      ))}
    </div>
  );
}

export const FEATURED = {
  title: 'Название продукта',
  description: 'Короткое описание продукта для примера длины строки',
  icon: <EvolutionComputeSVG />,
  href: '#featured-product',
  contentTitle: 'Доступные тарифы:',
  content: <FeaturedTariffs />,
};

export const CATEGORIES: SectionProductsCategory[] = [
  { value: 'popular', label: 'Популярное', items: ITEMS, featured: FEATURED },
  { value: 'infrastructure', label: 'Инфраструктура', items: ITEMS.slice(0, 3), featured: FEATURED },
  { value: 'network', label: 'Сети', items: ITEMS.slice(3) },
  { value: 'data', label: 'Платформа данных', items: ITEMS.slice(0, 2) },
  { value: 'security', label: 'Безопасность', items: ITEMS.slice(4) },
  { value: 'containers', label: 'Контейнеры', items: ITEMS.slice(2, 4) },
  { value: 'databases', label: 'Базы данных', items: ITEMS.slice(0, 1) },
  { value: 'management', label: 'Администрирование', items: ITEMS.slice(3) },
  { value: 'storage', label: 'Хранение', items: ITEMS.slice(4) },
];

export const PROMO: SectionProductsProps['promo'] = {
  title: 'Заголовок',
  caption: 'Подпись',
  value: '99',
  compactTitle: 'Текст ссылки',
  href: '#all-products',
};
