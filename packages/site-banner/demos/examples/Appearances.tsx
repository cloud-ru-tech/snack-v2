import { BannerSecondary } from '@ds/site-banner';

const bannerImage = 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp';

export function Appearances() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <BannerSecondary
        appearance='decor'
        title='Decor'
        description='Подложка из набора backgroundPredefined.'
        img={bannerImage}
        buttons={[{ label: 'Подключить', href: '#' }]}
      />
      <BannerSecondary
        appearance='brand'
        title='Brand'
        description='Акцентный цвет бренда.'
        img={bannerImage}
        buttons={[{ label: 'Подключить', href: '#' }]}
      />
      <BannerSecondary
        appearance='dark'
        title='Dark'
        description='Тёмная тема в поддереве баннера.'
        img={bannerImage}
        buttons={[{ label: 'Подключить', href: '#' }]}
      />
    </div>
  );
}
