// @vitest-environment jsdom
import { TEST_IDS } from '@ds/site-section-title';
import { act } from 'react';
import { hydrateRoot, Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { expect, test, vi } from 'vitest';

import { CONTAINER, SectionLeading } from '../src';

test('hydrates the original paragraphs and list inside the section description', async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  const view = (
    <SectionLeading
      container={CONTAINER.New}
      title='О компании'
      items={[]}
      description='<p>Награды</p><ul><li>Рейтинги</li></ul>'
    />
  );
  // eslint-disable-next-line @cloud-ru/ssr-safe-react/domApi -- The hydration test runs in jsdom.
  const container = document.createElement('div');
  container.innerHTML = renderToString(view);
  const selector = `[data-test-id="${TEST_IDS.description}"]`;
  const paragraph = container.querySelector(`${selector} > p`);
  expect(paragraph?.textContent).toBe('Награды');
  const onRecoverableError = vi.fn();
  let root: Root;
  await act(() => {
    root = hydrateRoot(container, view, { onRecoverableError });
  });

  try {
    expect(container.querySelector(`${selector} > p`)).toBe(paragraph);
    expect(container.querySelector(`${selector} > ul > li`)?.textContent).toBe('Рейтинги');
    expect(onRecoverableError).not.toHaveBeenCalled();
  } finally {
    await act(() => root.unmount());
    vi.unstubAllGlobals();
  }
});
