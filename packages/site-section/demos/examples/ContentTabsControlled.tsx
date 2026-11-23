import { SectionContentTabs } from '@ds/site-section';
import { useState } from 'react';

import { POSTER, VIDEO } from '../mediaFixtures';

export function ContentTabsControlled() {
  const [tab, setTab] = useState('data');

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
      ]}
      value={tab}
      onChange={setTab}
    />
  );
}
