import { SectionContent } from '@ds/site-section';

import { Canvas } from '#docs/components/Canvas';

import siteSectionDoc from '../docs/props.json';
import { CONTENT_IMAGE } from './contentFixtures';

export function SectionContentDemo() {
  return (
    <Canvas
      component={SectionContent}
      componentName='SectionContent'
      componentDoc={siteSectionDoc.SectionContent}
      defaultProps={{
        container: 'new',
        title: 'Облачная инфраструктура',
        description: 'Виртуальные машины, сети и хранилища. Запуск сервисов за несколько минут.',
        media: CONTENT_IMAGE,
        mediaPosition: 'left',
        button: { label: 'Подробнее', href: '#details' },
      }}
      controls={{
        title: { type: 'text' },
        description: { type: 'text' },
        mediaPosition: { type: 'select', options: ['left', 'right'] },
        container: { type: 'select', options: ['new', 'old'] },
      }}
      excludeProps={['media', 'button', 'background', 'containerBackground', 'className', 'onPlay', 'onError']}
    />
  );
}
