import { PromoTag } from '@ds/promo-tag';
import { HERO_ASPECT_RATIO } from '@ds/site-hero';

import poster from '../../../site-media/stories/assets/poster.webp?url';

export const PRODUCT = {
  title: 'Evolution Compute',
  description: 'Виртуальные машины в облаке с оплатой по факту использования.',
  breadcrumbs: [
    { id: 'home', label: 'Главная', href: 'https://cloud.ru/' },
    { id: 'catalog', label: 'Сервисы', href: 'https://cloud.ru/products' },
    { id: 'compute', label: 'Evolution Compute' },
  ],
  primaryAction: { label: 'Подключить', href: 'https://console.cloud.ru/' },
  secondaryAction: { label: 'Документация', href: 'https://cloud.ru/docs/' },
};

export const MEDIA = { src: poster, alt: 'Облачная инфраструктура', aspectRatio: HERO_ASPECT_RATIO.Landscape };

export const SUPPORT = {
  title: 'Наша забота о вас 24/7',
  subtitle: 'Техническая поддержка',
  description:
    'Решение вашей проблемы — всегда в приоритете. Ответим на все вопросы, объясним, как легко и быстро настроить продукты.',
  breadcrumbs: [PRODUCT.breadcrumbs[0], { id: 'support', label: 'Поддержка' }],
  primaryAction: { label: 'Связаться с поддержкой', href: 'https://cloud.ru/support' },
};

export function ProductTags() {
  return (
    <>
      <PromoTag size='s' appearance='green' roleAppearance='decor' label='Бесплатный старт' />
      <PromoTag size='s' appearance='neutral' roleAppearance='decor' label='Только для юрлиц и ИП' />
      <PromoTag size='s' appearance='violet' roleAppearance='decor' label='Публичное облако' />
      <PromoTag size='s' appearance='blue' roleAppearance='decor' label='Preview' />
    </>
  );
}

export const PRODUCT_NAV_BAR = {
  'aria-label': 'Разделы продукта',
  items: [
    { id: 'features', label: 'Возможности' },
    { id: 'pricing', label: 'Тарифы' },
  ],
  defaultActiveId: 'features',
};
