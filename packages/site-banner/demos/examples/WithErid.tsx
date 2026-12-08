import { BannerSecondary } from '@ds/site-banner';

const bannerImage = 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp';

export function WithErid() {
  return (
    <BannerSecondary
      title='Рекламный баннер'
      description='Тег «Реклама» в правом верхнем углу, подсказка — по наведению и фокусу.'
      img={bannerImage}
      erid={{ tip: 'ООО «Облако», erid: 2SDnjdLmZ1k' }}
      buttons={[{ label: 'Подробнее', href: '#' }]}
    />
  );
}
