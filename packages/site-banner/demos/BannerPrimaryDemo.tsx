import { BannerPrimary } from '@ds/site-banner';

import { Canvas } from '#docs/components/Canvas';

import bannerDoc from '../docs/props.json';

export function BannerPrimaryDemo() {
  return (
    <Canvas
      component={BannerPrimary}
      componentName='BannerPrimary'
      componentDoc={bannerDoc.BannerPrimary}
      defaultProps={{
        title: 'Облачные сервисы для бизнеса',
        description: 'Инфраструктура, данные и AI в одном облаке.',
        appearance: 'decor',
        background: 'neutralBackground',
        img: 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp',
        tags: [{ label: 'Акция действует до 31.12.2026' }, { label: 'Только для юрлиц и ИП', appearance: 'violet' }],
        buttons: [
          { label: 'Подключить', href: '#' },
          { label: 'Узнать больше', href: '#' },
        ],
        erid: { tip: 'ООО «Облако», erid: 2SDnjdLmZ1k' },
      }}
      controls={{
        title: { type: 'text' },
        description: { type: 'text' },
        appearance: { type: 'select', options: ['decor', 'brand', 'dark'] },
        background: {
          type: 'select',
          options: [
            'neutralBackground',
            'neutralBackground1Level',
            'primaryBackground',
            'blueBackground',
            'violetBackground',
            'greenBackground',
          ],
        },
      }}
      excludeProps={['id', 'img', 'tags', 'buttons', 'erid', 'className']}
    />
  );
}
