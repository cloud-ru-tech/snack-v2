import { Hero, HERO_LAYOUT } from '@ds/site-hero';

import { Canvas } from '#docs/components/Canvas';

import doc from '../docs/props.json';

export function HeroDemo() {
  return (
    <Canvas
      component={Hero}
      componentName='Hero'
      componentDoc={doc.Hero}
      defaultProps={{
        title: 'Сервисы',
        description: 'Вычислительные ресурсы, базы данных и машинное обучение.',
        layout: HERO_LAYOUT.Split,
      }}
      controls={{
        title: { type: 'text' },
        subtitle: { type: 'text' },
        description: { type: 'text' },
        layout: { type: 'radio', options: Object.values(HERO_LAYOUT) },
      }}
      excludeProps={['className', 'media', 'breadcrumbs', 'tags', 'primaryAction', 'secondaryAction', 'navBar']}
    />
  );
}
