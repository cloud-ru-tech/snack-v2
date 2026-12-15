import { CONTAINER, SectionPartnersItem, SectionPartnersProps } from '@ds/site-section';

import infrastructure from '../../../site-media/stories/assets/poster.webp?url';
import ai from '../../demos/assets/leading/ai.png?url';
import iaas from '../../demos/assets/leading/iaas.png?url';
import paas from '../../demos/assets/leading/paas.png?url';
import manager from '../../demos/assets/personal-manager.webp?url';

function wordmark(name: string, color: string, path: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 48">
    <path fill="${color}" d="${path}"/>
    <text x="46" y="34" fill="white" font-family="Arial,sans-serif" font-size="28" font-weight="bold">${name}</text>
  </svg>`;
  return { src: `data:image/svg+xml,${encodeURIComponent(svg)}`, alt: name };
}

export const TITLE = 'Наши партнёры';
export const DESCRIPTION = 'Команды рассказывают, как используют облако для своих продуктов.';
export const ALL_CASES_LINK = { title: '99 кейсов', href: '#cases' };

export const PARTNERS: SectionPartnersItem[] = [
  {
    value: 'sever',
    logo: wordmark('Север', '#9beadf', 'M4 40 21 6l17 34-17-10z'),
    image: { src: iaas, alt: 'Облако и сервер' },
    quote:
      'Развернули игровой маркетплейс на пяти виртуальных машинах Evolution Compute — платформа <mark>выдерживает 150 000 пользователей в день</mark>',
    caseLink: { href: '#case-sever' },
  },
  {
    value: 'orbita',
    logo: wordmark('Орбита', '#dec8ff', 'M22 6a18 18 0 1 0 0 36 18 18 0 0 0 0-36m0 9a9 9 0 1 1 0 18 9 9 0 0 1 0-18'),
    image: { src: ai, alt: 'Микросхема с вычислительными ядрами' },
    quote:
      'Для обучения моделей мы запускаем отдельный кластер. Когда эксперимент заканчивается, освобождаем ресурсы для следующей команды.',
    caseLink: { href: '#case-orbita', target: '_blank' },
  },
  {
    value: 'takt',
    logo: wordmark('Такт', '#ffc598', 'M3 19h8v20H3zm13-12h8v32h-8zm13 9h8v23h-8z'),
    image: { src: paas, alt: 'Облако с шестернёй' },
    quote:
      'Мы перенесли базы данных в управляемый сервис. Инженеры теперь сосредоточены на выпуске функций приложения.',
    caseLink: { href: '#case-takt' },
  },
  {
    value: 'spektr',
    logo: wordmark('Спектр', '#b9d9ff', 'M1 35 14 9h7L8 35zm11 0L25 9h7L19 35zm11 0L36 9h6L29 35z'),
    image: { src: infrastructure, alt: 'Заставка видео о создании инфраструктуры' },
    quote:
      'Раньше мы готовили тестовое окружение вручную. Теперь каждый разработчик разворачивает его по одному шаблону.',
    caseLink: { href: '#case-spektr' },
  },
  {
    value: 'liniya',
    logo: wordmark('Линия', '#ffc0d7', 'M2 35 16 9h9L11 35zm16 0L32 9h9L27 35z'),
    image: { src: manager, alt: 'Представитель команды' },
    quote:
      'Общий каталог сервисов помогает командам найти нужную конфигурацию и согласовать ресурсы перед запуском проекта.',
  },
];

export const SECTION_PROPS = {
  container: CONTAINER.New,
  title: TITLE,
  description: DESCRIPTION,
  items: PARTNERS,
  allCasesLink: ALL_CASES_LINK,
} satisfies SectionPartnersProps;
