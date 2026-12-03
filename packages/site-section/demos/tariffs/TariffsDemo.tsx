import { EvolutionComputeSVG, ManagedKubernetesSVG, S3StorageSVG } from '@ds/icons/services';
import { SectionTariffs, SectionTariffsCard, SectionTariffsProps } from '@ds/site-section';
import { TabsSegmented } from '@ds/site-tabs-segmented';
import { useState } from 'react';

import calculatorImage from './assets/calculator.webp?url';
import { PRODUCTS } from './products';
import { PricePeriod, ProductPlan } from './types';

const PRODUCT_ICONS = {
  compute: EvolutionComputeSVG,
  storage: S3StorageSVG,
  kubernetes: ManagedKubernetesSVG,
};
const TABS = PRODUCTS.map(({ value, label, description, href, icon }) => ({
  value,
  label,
  description,
  icon: PRODUCT_ICONS[icon],
  link: { href },
}));
const PERIODS = [
  { value: 'priceHourNds', label: 'В\u00a0час' },
  { value: 'priceDayNds', label: 'В\u00a0день' },
  { value: 'priceMonthNds', label: 'В\u00a0месяц' },
];
const DISCLAIMER =
  'Предварительный расчёт. Не является публичной офертой. Ресурсы предоставляются исключительно для тестирования. Не подразумевается их безвозмездное предоставление по смыслу пп.4 п.1 ст.575 ГК РФ';

export type TariffsDemoProps = Partial<SectionTariffsProps> & {
  showNavigation?: boolean;
  showPeriod?: boolean;
  empty?: boolean;
  status?: 'success' | 'loading' | 'error';
  onConnect?(plan: ProductPlan): void;
};

export function TariffsDemo({
  showNavigation = true,
  showPeriod = false,
  empty = false,
  status = 'success',
  onConnect,
  onTabBarChange,
  ...props
}: TariffsDemoProps) {
  const [product, setProduct] = useState(PRODUCTS[0].value);
  const [period, setPeriod] = useState<PricePeriod>('priceMonthNds');
  const [networks, setNetworks] = useState<Record<string, boolean>>({});

  const activeProduct = PRODUCTS.find(item => item.value === product) ?? PRODUCTS[0];
  const cards = activeProduct.cards({ period, status, networks, onConnect }).map(card => ({
    ...card,
    option: card.option && {
      ...card.option,
      onChange: (checked: boolean) => setNetworks(previous => ({ ...previous, [card.id]: checked })),
    },
    promoTag: {
      label: '4 000 бонусных рублей',
      tooltip: {
        tip: 'Бонусы для тестирования облачных сервисов',
        triggerLabel: 'Условия получения бонусов',
      },
    },
  }));

  const promo: SectionTariffsCard = {
    id: 'calculator',
    type: 'promo',
    title: activeProduct.promoTitle,
    backgroundImage: calculatorImage,
    button: { label: 'Собрать', href: `/calculator?product=${activeProduct.calculatorProduct}` },
    aiButton: activeProduct.assistantHref ? { href: activeProduct.assistantHref } : undefined,
  };

  const displayedCards = props.navigation === 'vertical' ? [promo, ...cards] : [...cards, promo];

  return (
    <SectionTariffs
      container='new'
      title='Начните с популярных сервисов'
      tabBarItems={showNavigation ? TABS : undefined}
      tabBarValue={product}
      onTabBarChange={value => {
        setProduct(value);
        onTabBarChange?.(value);
      }}
      cards={empty ? [] : displayedCards}
      filters={
        showPeriod && (
          <TabsSegmented
            items={PERIODS}
            value={period}
            onChange={value => setPeriod(value as PricePeriod)}
            size='s'
            aria-label='Период расчета'
          />
        )
      }
      disclaimer={DISCLAIMER}
      emptyState={<p role='status'>Тарифы пока недоступны</p>}
      {...props}
    />
  );
}
