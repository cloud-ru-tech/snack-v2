import {
  AiAssistantSVG,
  CloudChartSVG,
  HeadphonesMicrophoneSVG,
  ShieldDatacenterSVG,
  ShieldDataShieldSVG,
  SquareDiagramSVG,
} from '@ds/icons/interface/web';
import { SectionCardsBenefitsPromoItem, SectionCardsBenefitsPromoProps } from '@ds/site-section';
import { memo } from 'react';

export const ICONS: Record<string, SectionCardsBenefitsPromoItem['icon']> = {
  SquareDiagramSVG,
  AiAssistantSVG,
  CloudChartSVG,
  ShieldDatacenterSVG,
  HeadphonesMicrophoneSVG,
  ShieldDataShieldSVG: <ShieldDataShieldSVG />,
  fragment: (
    <>
      <AiAssistantSVG />
    </>
  ),
  memo: memo(AiAssistantSVG),
  forwardRef: AiAssistantSVG,
};

export function resolveIcon(icon: SectionCardsBenefitsPromoItem['icon']): SectionCardsBenefitsPromoItem['icon'] {
  return typeof icon === 'string' && Object.hasOwn(ICONS, icon) ? ICONS[icon] : icon;
}

export function resolveItems(items: SectionCardsBenefitsPromoProps['items']): SectionCardsBenefitsPromoProps['items'] {
  return items.map(item => ({ ...item, icon: resolveIcon(item.icon) }));
}

export const ITEMS: SectionCardsBenefitsPromoProps['items'] = Array.from({ length: 6 }, () => ({
  icon: 'SquareDiagramSVG',
  title: 'Заголовок',
  description: 'Описание преимущества для примера длины строки',
}));

export const LEGACY_PROPS: SectionCardsBenefitsPromoProps = {
  title: 'Делаем доступ к облакам и AI простым и удобным',
  description: 'Почему мы',
  id: 'about',
  items: [
    {
      icon: 'AiAssistantSVG',
      title: 'Персональный ИИ-помощник в облаке',
      description: 'Возьмет на себя часть задач и упростит вашу работу в облаке',
      link: '#ai-assistant',
    },
    {
      icon: 'CloudChartSVG',
      title: '130+ сервисов',
      description: 'Для любых задач в облаке: от размещения сайта до запуска ML-моделей',
      link: '#products',
    },
    {
      icon: 'ShieldDatacenterSVG',
      title: 'Защищенные ЦОД',
      description: 'Девять дата-центров в России с уровнем надежности Tier III',
      link: '#security',
    },
    {
      icon: 'HeadphonesMicrophoneSVG',
      title: 'Техническая поддержка 24/7',
      description:
        'Поможем по телефону <mark><a href="tel:88004442499">8 800 444-24-99</a></mark> и в <a href="mailto:support@cloud.ru">почте</a>',
      link: '#support',
    },
    {
      icon: 'ShieldDataShieldSVG',
      title: 'Безопасность данных',
      description: 'Сертификаты для работы с персональными данными и финансовыми операциями',
      link: '#data-security',
    },
  ],
};
