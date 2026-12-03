import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import { SectionTariffsCard } from '@ds/site-section';

import calculatorImage from '../../demos/tariffs/assets/calculator.webp?url';
import styles from './styles.module.scss';

export const LAYOUTS: { layoutType: LayoutType; className: string }[] = [
  { layoutType: LAYOUT_TYPE.Desktop, className: styles.desktop },
  { layoutType: LAYOUT_TYPE.DesktopSmall, className: styles.desktopSmall },
  { layoutType: LAYOUT_TYPE.Tablet, className: styles.tablet },
  { layoutType: LAYOUT_TYPE.Mobile, className: styles.mobile },
];

export const CARD_VARIANTS: SectionTariffsCard[] = [
  {
    id: 'basic',
    type: 'basic',
    title: 'Evolution Compute',
    description: 'Виртуальные машины для развертывания сервисов и приложений',
    button: { label: 'Подключить' },
  },
  {
    id: 'detailed',
    type: 'detailed',
    price: '641,23 ₽',
    period: 'в месяц с НДС',
    description: 'Небольшая рабочая нагрузка',
    parameters: [
      { label: 'Гарантированная доля vCPU', value: '10% доля' },
      { label: 'Количество vCPU, шт', value: '1 vCPU' },
      { label: 'Объем RAM', value: '1 ГБ' },
      { label: 'Диск NVMe', value: '30 ГБ' },
    ],
    option: { label: 'Добавить IP-адрес', checked: false },
    promoTag: {
      label: '4 000 бонусных рублей',
      tooltip: {
        tip: 'Бонусы для тестирования облачных сервисов',
        triggerLabel: 'Условия получения бонусов',
      },
    },
    button: { label: 'Подключить' },
  },
  {
    id: 'promo',
    type: 'promo',
    title: 'Соберите свою виртуальную машину в калькуляторе или с ИИ-помощником в консоли',
    backgroundImage: calculatorImage,
    button: { label: 'Собрать' },
    aiButton: {},
  },
];
