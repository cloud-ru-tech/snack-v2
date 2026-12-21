import { CardLeadingItem, CONTAINER, SectionLeadingProps } from '@ds/site-section';

import ai from '../../demos/assets/leading/ai.png?url';
import iaas from '../../demos/assets/leading/iaas.png?url';
import paas from '../../demos/assets/leading/paas.png?url';

export const ITEMS: CardLeadingItem[] = [ai, iaas, paas].map((image, index) => ({
  value: '',
  label: 'Заголовок',
  description: 'Подпись',
  image,
  'data-test-id': `leading-card-${index}`,
}));

export const AWARDS_LINK = { label: 'Смотреть все награды', href: '/awards' };

export const LEGACY_PROPS: SectionLeadingProps = {
  id: 'leading-legacy',
  container: CONTAINER.New,
  title: 'Cloud.ru — ведущий провайдер облачных и AI-технологий',
  description: 'Мы создаём персональные решения и решаем задачи бизнеса любого масштаба.',
  titleTag: 'h2',
  backgroundColor: 'neutral-background1-level',
  className: 'legacy-leading',
  footerDescription: 'По данным исследований рынка облачных и AI-сервисов.',
  items: [
    {
      value: '№1',
      label: 'по темпам роста IaaS',
      description: 'iKS-Consulting, 2024',
      image: iaas,
      'data-test-id': 'legacy-iaas',
    },
    { value: '№1', label: 'в сегменте PaaS', description: 'iKS-Consulting, 2024', image: paas },
    { value: '№1', label: 'на рынке AI', description: 'CNews Analytics, 2023', image: ai },
  ],
};
