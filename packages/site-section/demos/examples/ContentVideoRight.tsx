import { SectionContent } from '@ds/site-section';

import { VIDEO } from '../mediaFixtures';

export function ContentVideoRight() {
  return (
    <SectionContent
      container='new'
      title='Как устроено облако'
      description='Двухминутный обзор сервисов платформы.'
      media={{ type: 'video', ...VIDEO }}
      mediaPosition='right'
    />
  );
}
