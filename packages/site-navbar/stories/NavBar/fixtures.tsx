import { SpeechBubbleSVG } from '@ds/icons/interface/web';
import { NavBarItem } from '@ds/site-navbar';

export const SECTIONS: NavBarItem[] = [
  { id: 'overview', label: 'Обзор' },
  { id: 'features', label: 'Возможности' },
  { id: 'prices', label: 'Стоимость' },
  { id: 'faq', label: 'Вопросы и ответы' },
];

export function withIcons(items: NavBarItem[]) {
  return items.map(item => (item.id === 'faq' ? { ...item, icon: <SpeechBubbleSVG /> } : item));
}
