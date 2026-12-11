import { CardRelation } from '@ds/site-cards';

import cover from '../assets/cover.jpg?url';

export function UpcomingEvent() {
  return (
    <div style={{ maxWidth: 384 }}>
      <CardRelation
        type='eventUpcoming'
        title='Как масштабировать облачную инфраструктуру'
        meta='Вебинар · Онлайн'
        href='/events/cloud-infrastructure'
        image={{ src: cover, alt: '' }}
        date='20 июля'
        dateHint='через 3 дня'
        participantsCount={128}
        data-test-id='cloud-infrastructure-event'
      />
    </div>
  );
}
