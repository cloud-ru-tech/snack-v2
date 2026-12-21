import { CONTAINER, SECTION_COLORS, SectionLeading } from '@ds/site-section';

import ai from '../assets/leading/ai.png?url';
import iaas from '../assets/leading/iaas.png?url';
import paas from '../assets/leading/paas.png?url';

const ITEMS = [
  { value: '№1', label: 'на рынке AI', description: 'CNews Analytics, 2023', image: ai },
  { value: '№1', label: 'по темпам роста IaaS', description: 'iKS-Consulting, 2024', image: iaas },
  { value: '№1', label: 'в сегменте PaaS', description: 'iKS-Consulting, 2024', image: paas },
];

export function SectionLeadingDemo() {
  return (
    <SectionLeading
      container={CONTAINER.New}
      title='Cloud.ru — ведущий провайдер облачных и AI-технологий'
      backgroundColor={SECTION_COLORS.NeutralBackground}
      items={ITEMS}
      footerDescription='По данным исследований рынка облачных и AI-сервисов.'
    />
  );
}
