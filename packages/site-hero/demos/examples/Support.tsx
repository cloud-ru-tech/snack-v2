import { Hero } from '@ds/site-hero';

export function Support() {
  return (
    <Hero
      layout='centered'
      subtitle='Техническая поддержка'
      title='Наша забота о вас 24/7'
      description='Решение вашей проблемы — всегда в приоритете. Ответим на все вопросы, объясним, как легко и быстро настроить продукты.'
      breadcrumbs={[
        { id: 'home', label: 'Главная', href: 'https://cloud.ru/' },
        { id: 'support', label: 'Поддержка' },
      ]}
      primaryAction={{ label: 'Связаться с поддержкой', href: 'https://cloud.ru/support' }}
    />
  );
}
