import { HeaderLayout } from '@ds/uikit-product-header';

import { Canvas } from '#docs/components/Canvas';

import doc from '../docs/props.json';
import { Breadcrumbs, Logo, Menu, ProjectSelect, Search, Toolbar } from '../stories/PlugElement';

export function HeaderLayoutDemo() {
  return (
    <Canvas
      component={HeaderLayout}
      componentDoc={doc.HeaderLayout}
      defaultProps={{
        menu: <Menu />,
        logo: <Logo />,
        select: <ProjectSelect />,
        search: <Search />,
        breadcrumbs: <Breadcrumbs />,
        toolbar: <Toolbar />,
        'data-test-id': 'header-layout-demo',
      }}
    />
  );
}
