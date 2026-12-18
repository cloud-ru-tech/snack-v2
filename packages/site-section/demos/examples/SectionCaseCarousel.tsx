import { CASE_CAROUSEL_TEST_IDS, SectionCaseCarousel, SectionCaseCarouselItem } from '@ds/site-section';

function logo(name: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 136 48">
    <text x="0" y="35" fill="${color}" font-family="Arial,sans-serif" font-size="30" font-weight="bold">${name}</text>
  </svg>`;
  return { src: `data:image/svg+xml,${encodeURIComponent(svg)}`, alt: name };
}

export const CASE_ITEMS = [
  {
    id: 'sever',
    logo: logo('Север', '#3864ca'),
    categories: ['Розничная торговля'],
    title: 'Как сеть магазинов <mark>вдвое ускорила</mark> обработку заказов',
    href: '#case-sever',
  },
  {
    id: 'orbita',
    logo: logo('Орбита', '#7453be'),
    categories: ['Транспорт', 'Логистика'],
    title: 'Как служба доставки перенесла маршруты в облако и <mark>сократила расходы на 30%</mark>',
    href: '#case-orbita',
  },
  {
    id: 'takt',
    logo: logo('Такт', '#007c76'),
    categories: ['Образование'],
    title: 'Как онлайн-школа провела экзамен для <mark>50 тысяч учеников</mark>',
    href: '#case-takt',
  },
  {
    id: 'liniya',
    logo: logo('Линия', '#bb4d33'),
    categories: ['Промышленность'],
    title: 'Как завод перенёс в облако систему контроля качества',
    href: '#case-liniya',
  },
  {
    id: 'spektr',
    logo: logo('Спектр', '#396999'),
    categories: ['Медицина'],
    title: 'Как сеть клиник объединила <mark>120 филиалов</mark> в одной системе',
    href: '#case-spektr',
  },
].map(item => ({ ...item, 'data-test-id': `case-${item.id}` })) satisfies SectionCaseCarouselItem[];

export function SectionCaseCarouselDemo() {
  return (
    <SectionCaseCarousel
      container='new'
      title='Кейсы клиентов'
      items={CASE_ITEMS}
      data-test-id={CASE_CAROUSEL_TEST_IDS.root}
    />
  );
}
