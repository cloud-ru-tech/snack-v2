import { UsersSVG } from '@ds/icons/interface/product';
import { CloudArrowSVG, RoundUserStarSVG } from '@ds/icons/interface/web';
import { SectionPersonalManager, SectionPersonalManagerItem, SectionPersonalManagerProps } from '@ds/site-section';

import managerImage from '../assets/personal-manager.webp?url';

export const MANAGER: SectionPersonalManagerProps['manager'] = {
  title: 'Индивидуальный подход к каждому клиенту',
  description: 'Проведем бесплатную консультацию по вашему проекту, ответим на вопросы и подберем лучшие решения.',
  tags: ['Настройка сервисов', 'Проблемы с доступом', 'Производительность', 'Биллинг и оплата', 'Безопасность'],
  image: { src: managerImage, alt: '' },
};

export const ITEMS: SectionPersonalManagerItem[] = [
  { id: 'experts', icon: UsersSVG, content: '1 400+ экспертов в области IT, кибербезопасности и AI' },
  {
    id: 'migration',
    icon: CloudArrowSVG,
    content: 'Проверенные методологии и лучшие практики бесшовной миграции в облако',
  },
  {
    id: 'manager',
    icon: RoundUserStarSVG,
    content: 'Персональный менеджер для сопровождения ваших задач',
    priority: true,
  },
];

export const PROMO: SectionPersonalManagerProps['promo'] = {
  title: 'Получить консультацию',
  compactTitle: 'Получить консультацию',
  caption: 'Круглосуточно',
  value: '24/7',
  href: '/consultation',
};

export function PersonalManager() {
  return (
    <SectionPersonalManager
      container='new'
      title='Персональный менеджер'
      manager={MANAGER}
      items={ITEMS}
      promo={PROMO}
    />
  );
}
