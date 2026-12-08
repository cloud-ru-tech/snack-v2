import { BannerSecondary } from '@ds/site-banner';

const bannerImage = 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp';

export function BackgroundFill() {
  return (
    <BannerSecondary
      appearance='decor'
      background='violetBackground'
      title='Курсы и сертификации'
      description='Фиолетовая подложка из набора backgroundPredefined.'
      img={bannerImage}
      buttons={[{ label: 'Подробнее', href: '#' }]}
    />
  );
}
