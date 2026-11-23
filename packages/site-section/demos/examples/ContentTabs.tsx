import { SectionContentTabs } from '@ds/site-section';

import { POSTER, VIDEO } from '../mediaFixtures';

export function ContentTabs() {
  return (
    <SectionContentTabs
      container='new'
      items={[
        {
          value: 'infrastructure',
          label: 'Создание инфраструктуры',
          media: { type: 'image', src: POSTER, alt: 'Панель управления инфраструктурой' },
        },
        { value: 'data', label: 'Данные', media: { type: 'video', ...VIDEO } },
        {
          value: 'ai',
          label: 'Искусственный интеллект',
          media: { type: 'image', src: POSTER, alt: 'Сервисы искусственного интеллекта' },
        },
      ]}
      button={{ label: 'Подробнее', href: '#details' }}
    />
  );
}
