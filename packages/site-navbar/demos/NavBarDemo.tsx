import { NavBar } from '@ds/site-navbar';

import { Canvas } from '#docs/components/Canvas';

import doc from '../docs/props.json';
import { productSections } from './examples/ProductSections';

export function NavBarDemo() {
  return (
    <Canvas
      component={NavBar}
      componentName='NavBar'
      componentDoc={doc.NavBar}
      defaultProps={{ items: productSections, 'aria-label': 'Перейти к разделу примера' }}
      controls={{ 'aria-label': { type: 'text' } }}
      excludeProps={['items', 'onItemClick', 'className', 'sticky', 'topOffset', 'defaultActiveId', 'activeId']}
    />
  );
}
