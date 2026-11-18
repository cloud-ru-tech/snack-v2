import { describe, expect, it } from 'vitest';

import { isFileDrag, pickFiles } from '../src/utils/files';

function makeFile(name: string, { type = 'text/plain', size = 1 }: { type?: string; size?: number } = {}): File {
  return new File(['x'.repeat(size)], name, { type });
}

describe('pickFiles', () => {
  it('multiple mode keeps every file without restrictions', () => {
    const files = [makeFile('a.txt'), makeFile('b.txt')];
    expect(pickFiles(files, {})).toEqual({ accepted: files, rejected: [] });
  });

  it('single mode keeps only the first file', () => {
    const [first, second] = [makeFile('id_ed25519.pub'), makeFile('notes.txt')];
    expect(pickFiles([first, second], { mode: 'single' })).toEqual({ accepted: [first], rejected: [] });
  });

  it('single mode checks only the first file against accept', () => {
    const [image, key] = [makeFile('photo.png', { type: 'image/png' }), makeFile('id_rsa.pub')];
    const result = pickFiles([image, key], { mode: 'single', accept: '.pub' });

    expect(result.accepted).toEqual([]);
    expect(result.rejected).toEqual([{ file: image, reason: 'mime' }]);
  });

  it('splits by accept and maxSize', () => {
    const small = makeFile('small.pdf', { type: 'application/pdf', size: 10 });
    const large = makeFile('large.pdf', { type: 'application/pdf', size: 100 });
    const image = makeFile('photo.png', { type: 'image/png', size: 10 });

    const result = pickFiles([small, large, image], { accept: ['.pdf'], maxSize: 50 });

    expect(result.accepted).toEqual([small]);
    expect(result.rejected).toEqual([
      { file: large, reason: 'maxSize' },
      { file: image, reason: 'mime' },
    ]);
  });

  it('returns empty lists for no files', () => {
    expect(pickFiles([], { mode: 'single' })).toEqual({ accepted: [], rejected: [] });
  });
});

describe('isFileDrag', () => {
  const withTypes = (types: string[]) => ({ types }) as unknown as DataTransfer;

  it('detects files among the drag types', () => {
    expect(isFileDrag(withTypes(['Files']))).toBe(true);
    expect(isFileDrag(withTypes(['text/uri-list', 'Files']))).toBe(true);
  });

  it('ignores text, html and missing dataTransfer', () => {
    expect(isFileDrag(withTypes(['text/plain', 'text/html']))).toBe(false);
    expect(isFileDrag(null)).toBe(false);
    expect(isFileDrag(undefined)).toBe(false);
  });
});
