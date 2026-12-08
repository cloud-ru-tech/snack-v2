import { BannerPrimary } from '@ds/site-banner';

const bannerImage = 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp';

export function WithTags() {
  return (
    <BannerPrimary
      title='Облачные сервисы для бизнеса'
      description='Инфраструктура, данные и AI в одном облаке.'
      img={bannerImage}
      tags={[
        { label: 'Акция действует до 31.12.2026' },
        {
          label: 'Только для юрлиц и ИП',
          appearance: 'violet',
          tip: 'Для организаций и индивидуальных предпринимателей',
        },
      ]}
      buttons={[
        { label: 'Подключить', href: '#' },
        { label: 'Узнать больше', href: '#' },
      ]}
    />
  );
}
