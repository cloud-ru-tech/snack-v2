import { PlaceholderSVG } from '@ds/icons/interface/system';
import { TabsSegmented } from '@ds/site-tabs-segmented';

const ITEMS = [
  {
    value: 'infrastructure',
    label: 'Инфраструктура',
    icon: <PlaceholderSVG />,
    description: 'Виртуальные машины, сети и хранилища для запуска сервисов.',
    link: { href: '#infrastructure' },
  },
  {
    value: 'data',
    label: 'Данные',
    icon: <PlaceholderSVG />,
    description: 'Управляемые базы данных и аналитика.',
    link: { href: '#data' },
  },
  {
    value: 'ai',
    label: 'Искусственный интеллект',
    icon: <PlaceholderSVG />,
    description: 'Модели и инструменты для обучения и инференса.',
    link: { href: '#ai', label: 'Все сервисы AI' },
  },
];

export function SideMenu() {
  return <TabsSegmented items={ITEMS} orientation='vertical' />;
}
