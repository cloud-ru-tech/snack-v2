import { AiAssistantSVG, CloudChartSVG, ShieldDatacenterSVG } from '@ds/icons/interface/web';
import { SectionCardsBenefitsPromo } from '@ds/site-section';

const ITEMS = [
  {
    icon: AiAssistantSVG,
    title: 'Персональный ИИ-помощник',
    description: 'Поможет с повседневными задачами в облаке',
    link: '#assistant',
  },
  {
    icon: CloudChartSVG,
    title: '130+ сервисов',
    description: 'От размещения сайта до запуска ML-моделей',
    link: '#services',
  },
  {
    icon: ShieldDatacenterSVG,
    title: 'Защищенные ЦОД',
    description: 'Надёжная инфраструктура для ваших данных',
    link: '#security',
  },
];

export function SectionCardsBenefitsPromoDemo() {
  return <SectionCardsBenefitsPromo title='Почему нас выбирают' items={ITEMS} />;
}
