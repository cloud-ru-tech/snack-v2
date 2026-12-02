import { Hero } from '@ds/site-hero';

export function Product() {
  return (
    <Hero
      title='Evolution Compute'
      description='Виртуальные машины для приложений и сервисов.'
      media={{
        src: 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp',
        alt: 'Панель управления виртуальными машинами',
        aspectRatio: '16/10',
      }}
      primaryAction={{ label: 'Подключить', href: 'https://console.cloud.ru/' }}
      secondaryAction={{ label: 'Документация', href: 'https://cloud.ru/docs/' }}
    />
  );
}
