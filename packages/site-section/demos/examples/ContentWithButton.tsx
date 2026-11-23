import { SectionContent } from '@ds/site-section';

import { POSTER } from '../mediaFixtures';

export function ContentWithButton() {
  return (
    <SectionContent
      container='new'
      title='Облачная инфраструктура'
      description='Виртуальные машины, сети и хранилища. Запуск сервисов за несколько минут.'
      media={{ type: 'image', src: POSTER, alt: 'Панель управления облачной инфраструктурой' }}
      button={{ label: 'Подробнее', href: '#details' }}
    />
  );
}
