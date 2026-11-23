import { SectionContentList } from '@ds/site-section';

import { POSTER } from '../mediaFixtures';

export function ContentListRichText() {
  return (
    <SectionContentList
      container='new'
      items={[
        { title: 'Виртуальные машины', description: 'Конфигурации под любую нагрузку с <b>оплатой по факту</b>.' },
        { title: 'Сеть', description: 'Балансировщики, VPN и <a href="#network">частные сети</a>.' },
        { title: 'Поддержка' },
      ]}
      media={{ type: 'image', src: POSTER, alt: 'Панель управления облачной инфраструктурой' }}
    />
  );
}
