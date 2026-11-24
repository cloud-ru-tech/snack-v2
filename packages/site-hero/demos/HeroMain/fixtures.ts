import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { HeroPromo } from '@ds/site-hero';

import background from './assets/background.jpg?url';
import cloud from './assets/cloud.png?url';
import compute from './assets/compute.png?url';
import gigachat from './assets/gigachat.png?url';
import hybrid from './assets/hybrid.png?url';

export const BACKGROUND = background;
export const TITLE = 'Облачные<br>и ИИ-сервисы';
export const SUBTITLE = 'Для бизнеса любого масштаба';

export const PROMOS: HeroPromo[] = [
  {
    id: 'gigachat',
    title: 'Новые ИИ-модели GigaChat 4',
    description: 'Тестируйте GigaChat 4 708B и GigaChat 4 37B в Evolution Foundation Models',
    image: gigachat,
    href: '#gigachat',
  },
  {
    id: 'hybrid',
    title: 'Частные и гибридные решения',
    description: 'Создаем облачную инфраструктуру в вашем контуре — от проектирования до эксплуатации',
    image: hybrid,
    href: '#hybrid',
  },
  {
    id: 'services',
    title: 'Облачные сервисы',
    description: 'Инфраструктура для ваших проектов.',
    image: cloud,
    href: '#services',
  },
  {
    id: 'compute',
    title: 'Вычислительные ресурсы',
    description: 'Мощности для любых задач.',
    image: compute,
    href: '#resources',
  },
];

const MOBILE_PROMOS = PROMOS.map(promo =>
  promo.id === 'hybrid' ? { ...promo, description: 'Создаем облачную инфраструктуру в вашем контуре' } : promo,
);

export function getDemoPromos(layoutType: LayoutType) {
  return layoutType === LAYOUT_TYPE.Mobile ? MOBILE_PROMOS : PROMOS;
}
