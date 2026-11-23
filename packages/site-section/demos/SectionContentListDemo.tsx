import { SectionContentList } from '@ds/site-section';

import { Canvas } from '#docs/components/Canvas';

import siteSectionDoc from '../docs/props.json';
import { CONTENT_IMAGE } from './contentFixtures';

export function SectionContentListDemo() {
  return (
    <Canvas
      component={SectionContentList}
      componentName='SectionContentList'
      componentDoc={siteSectionDoc.SectionContentList}
      defaultProps={{
        container: 'new',
        items: [
          { title: 'Виртуальные машины', description: 'Конфигурации под любую нагрузку с оплатой по факту.' },
          { title: 'Объектное хранилище', description: 'S3-совместимое хранилище для бэкапов и статики.' },
          { title: 'Сеть', description: 'Балансировщики, VPN и частные сети.' },
        ],
        media: CONTENT_IMAGE,
        mediaPosition: 'left',
      }}
      controls={{
        mediaPosition: { type: 'select', options: ['left', 'right'] },
        container: { type: 'select', options: ['new', 'old'] },
      }}
      excludeProps={['items', 'media', 'background', 'containerBackground', 'className', 'onPlay', 'onError']}
    />
  );
}
