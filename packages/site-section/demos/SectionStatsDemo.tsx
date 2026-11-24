import { CONTAINER, SectionStats } from '@ds/site-section';

const ITEMS = [
  { title: '99.95', subtitle: '%', description: 'Доступность сервисов' },
  { title: '150', subtitle: '+', description: 'Регионов присутствия' },
  { title: '24', subtitle: '/7', description: 'Поддержка' },
  { title: '1', subtitle: 'млн', description: 'Пользователей' },
];

export function SectionStatsDemo() {
  return <SectionStats container={CONTAINER.New} title='Облако в цифрах' items={ITEMS} />;
}
