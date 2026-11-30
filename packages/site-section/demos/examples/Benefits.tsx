import { PresentSVG } from '@ds/icons/interface/web';
import { SectionBenefits, SectionBenefitsItem } from '@ds/site-section';
import { useState } from 'react';

const TABS = [
  { value: 'infrastructure', label: 'Инфраструктура' },
  { value: 'support', label: 'Поддержка' },
];

const ITEMS: Record<string, SectionBenefitsItem[]> = {
  infrastructure: [
    {
      id: 'trial',
      icon: PresentSVG,
      title: 'Попробуйте бесплатно',
      description: 'Проверьте, как сервис подходит вашему проекту, перед подключением.',
      tag: { label: 'Бесплатно', appearance: 'blue' },
    },
    {
      id: 'regions',
      leading: 'number',
      number: 3,
      title: 'Зоны доступности',
      tag: { label: 'Инфраструктура' },
    },
    {
      id: 'scale',
      leading: 'none',
      title: 'Рост вместе с проектом',
      description: 'Добавляйте ресурсы по мере роста нагрузки.',
      tags: [{ label: 'IaaS' }, { label: 'PaaS' }],
    },
  ],
  support: [
    { id: 'manager', title: 'Помощь экспертов', description: 'Специалисты помогут выбрать и настроить сервисы.' },
  ],
};

export function Benefits() {
  const [value, setValue] = useState(TABS[0].value);

  return (
    <SectionBenefits
      container='new'
      title='Преимущества'
      description='Что вы получаете, выбирая наш продукт'
      items={ITEMS[value]}
      columns={3}
      layoutPresets={{ mobile: { columns: 2 } }}
      tabBarItems={TABS}
      tabBarValue={value}
      onTabBarChange={setValue}
    />
  );
}
