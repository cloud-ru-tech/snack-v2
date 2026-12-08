import { BannerTertiary } from '@ds/site-banner';

const bannerImage = 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp';

export function Tertiary() {
  return (
    <BannerTertiary
      title='Вебинар по Kubernetes'
      description='12 декабря, онлайн'
      img={bannerImage}
      button={{ label: 'Записаться', href: '#' }}
    />
  );
}
