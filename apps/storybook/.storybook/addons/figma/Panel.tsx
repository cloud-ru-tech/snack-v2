import './panel.css';

import { useState } from 'react';
import { useChannel } from 'storybook/manager-api';

import { EVENT_SET, type FigmaPayload } from './constants';

export function FigmaPanel() {
  const [payload, setPayload] = useState<FigmaPayload>(null);

  useChannel({
    [EVENT_SET]: (next: FigmaPayload) => setPayload(next),
  });

  if (!payload) {
    return (
      <div className='ds-figma-empty'>
        Добавь узел пакета в соответствующую карту <code>apps/docs/src/lib/figma-*.ts</code> или укажи{' '}
        <code>parameters.design</code> в story.
      </div>
    );
  }

  return (
    <div className='ds-figma-root'>
      <iframe className='ds-figma-iframe' src={payload.url} allowFullScreen title='Figma' />
    </div>
  );
}
