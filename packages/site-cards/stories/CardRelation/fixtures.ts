import { CardRelationProps } from '@ds/site-cards';

import cover from '../../demos/assets/cover.jpg?url';

const IMAGE = { src: cover, alt: '' };

export const UPCOMING = {
  type: 'eventUpcoming',
  title: 'Как масштабировать облачную инфраструктуру',
  meta: 'Вебинар · Онлайн',
  image: IMAGE,
  href: '/events/cloud-infrastructure',
  date: '20 июля',
  dateHint: 'через 3 дня',
  participantsCount: 128,
  'data-test-id': 'card-relation',
} satisfies CardRelationProps;

export const MATERIALS: CardRelationProps[] = [
  UPCOMING,
  {
    type: 'eventPast',
    title: 'Как прошла конференция по облачным технологиям',
    meta: 'Конференция',
    image: IMAGE,
    href: '/events/cloud-conference',
    hasRecording: true,
    'data-test-id': 'card-relation-past',
  },
  {
    type: 'blog',
    title: 'Как выбрать облачное хранилище',
    meta: 'Инфраструктура · 8 минут',
    image: IMAGE,
    href: '/blog/cloud-storage',
    'data-test-id': 'card-relation-blog',
  },
  {
    type: 'course',
    title: 'Основы Kubernetes',
    meta: 'Для начинающих · 4 часа',
    image: IMAGE,
    href: '/courses/kubernetes',
    'data-test-id': 'card-relation-course',
  },
];
