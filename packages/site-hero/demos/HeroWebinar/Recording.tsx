import { HeroWebinar } from '@ds/site-hero';

import { VIDEO } from '../../../site-media/demos/fixtures';

export function Recording() {
  return (
    <HeroWebinar
      data-test-id='webinar-recording-demo'
      title='Как запустить виртуальную машину'
      status='record'
      formatLabel='Вебинар'
      dateLabel='15 октября 2026'
      speakers={[{ name: 'Мария Иванова', description: 'Архитектор облачных решений' }]}
      video={VIDEO}
      sticky={false}
    />
  );
}
