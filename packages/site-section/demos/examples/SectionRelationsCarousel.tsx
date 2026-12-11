import { SectionRelationsCarousel, SectionRelationsCarouselItem } from '@ds/site-section';

import ai from '../assets/leading/ai.png?url';
import iaas from '../assets/leading/iaas.png?url';
import paas from '../assets/leading/paas.png?url';

export const RELATIONS_ITEMS: SectionRelationsCarouselItem[] = [
  {
    id: 'cloud-conference',
    type: 'eventUpcoming',
    title: 'Облачная инфраструктура для бизнеса',
    meta: 'Конференция · Онлайн',
    date: '20 июля',
    dateHint: 'через 3 дня',
    participantsCount: 95,
    href: '/events/cloud-conference',
    image: { src: iaas, alt: '' },
  },
  {
    id: 'deploy-webinar',
    type: 'eventPast',
    title: 'Как развернуть приложение в облаке',
    meta: 'Вебинар · Онлайн',
    hasRecording: true,
    href: '/events/deploy-webinar',
    image: { src: paas, alt: '' },
  },
  {
    id: 'ai-model',
    type: 'blog',
    title: 'Как выбрать модель для ИИ-помощника',
    meta: 'Блог · 8 минут',
    href: '/blog/ai-model',
    target: '_blank',
    image: { src: ai, alt: '' },
  },
  {
    id: 'cloud-basics',
    type: 'course',
    title: 'Основы облачных вычислений',
    meta: 'Курс · 4 часа',
    href: '/education/cloud-basics',
    target: '_blank',
    image: { src: iaas, alt: '' },
  },
  {
    id: 'cloud-certification',
    type: 'course',
    title: 'Облачный инженер',
    meta: 'Сертификация',
    actionLabel: 'Подробнее о сертификации',
    href: '/education/cloud-certification',
    target: '_blank',
    image: { src: paas, alt: '' },
  },
];

export function SectionRelationsCarouselDemo() {
  return <SectionRelationsCarousel container='new' title='Материалы по теме' items={RELATIONS_ITEMS} />;
}
