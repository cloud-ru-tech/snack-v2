import { type HeroWebinarProps, WEBINAR_TEST_IDS } from '@ds/site-hero';

import sampleVideo from '../../../site-media/stories/assets/sample.mp4?url';
import poster from '../../demos/HeroWebinar/assets/poster.png?url';
import recordPoster from '../../demos/HeroWebinar/assets/record.png?url';

export const POSTER = poster;
export const RECORD_POSTER = recordPoster;
export const START_AT = '2027-01-01T11:00:00+03:00';
export const WEBINAR = {
  'data-test-id': WEBINAR_TEST_IDS.root,
  title: 'Название мероприятия в одну или две строки',
  status: 'announce',
  dateLabel: '1 января 2027, 11:00 мск',
  registeredCount: 94,
  poster: POSTER,
  video: { src: sampleVideo, poster: RECORD_POSTER, muted: true },
  breadcrumbs: [
    { id: 'home', label: 'Главная', href: '/' },
    { id: 'events', label: 'Мероприятия', href: '/events/' },
    { id: 'webinar', label: 'Вебинары' },
  ],
  speakers: [{ name: 'Имя Фамилия', description: 'Должность, компания' }],
  navigation: [
    { label: 'О мероприятии', href: '#about' },
    { label: 'Спикеры', href: '#speakers' },
    { label: 'Продукты', href: '#products' },
    { label: 'Материалы', href: '#materials' },
  ],
  pageActions: {},
} satisfies HeroWebinarProps;

export function getFixtureForStatus(status: HeroWebinarProps['status']) {
  if (status === 'noRecord') {
    return { poster: RECORD_POSTER, dateLabel: '1 января 2027, 18:00 мск', formatLabel: 'Город, офлайн' };
  }
  return {
    poster: status === 'record' ? RECORD_POSTER : POSTER,
    dateLabel: WEBINAR.dateLabel,
    formatLabel: undefined,
  };
}
