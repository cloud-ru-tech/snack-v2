import { EvolutionComputeSVG, ManagedPostgreSqlSVG } from '@ds/icons/services';
import { ProductStatsColumn, SectionProducts, SectionProductsCategory } from '@ds/site-section';

const CATEGORIES: SectionProductsCategory[] = [
  {
    value: 'popular',
    label: 'Популярное',
    items: [
      {
        id: 'postgresql',
        title: 'Managed PostgreSQL',
        description: 'Управляемая база данных',
        icon: <ManagedPostgreSqlSVG />,
        href: '/products/managed-postgresql',
      },
    ],
    featured: {
      title: 'Виртуальные машины',
      description: 'Вычислительные ресурсы под вашу нагрузку',
      icon: <EvolutionComputeSVG />,
      href: '/products/evolution-compute',
      contentTitle: 'Доступные тарифы:',
      content: (
        <ProductStatsColumn
          price='1 774,81 ₽'
          period='В месяц с НДС'
          load='Средняя нагрузка'
          resources={[
            { label: '4 GB RAM', value: 60 },
            { label: '2 vCPU', value: 20 },
          ]}
        />
      ),
    },
  },
];

export function Products() {
  return (
    <SectionProducts
      container='new'
      title='Продукты Cloud.ru'
      description='Облачные сервисы для ваших задач'
      categories={CATEGORIES}
      promo={{ title: 'Все продукты', compactTitle: 'Все продукты', href: '/products' }}
    />
  );
}
