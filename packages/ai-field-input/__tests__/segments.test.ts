import { describe, expect, it } from 'vitest';

import { AiFieldInputValue } from '../src/types';
import {
  docToSegments,
  isValueEmpty,
  segmentsToDoc,
  segmentsToText,
  serializeSegments,
  textToSegments,
  toSecureValue,
} from '../src/utils/segments';

describe('segments ⇄ doc', () => {
  it('round-trips text, line breaks, skill, mention and search', () => {
    const value: AiFieldInputValue = [
      { type: 'text', text: 'Первая строка\nВторая ' },
      { type: 'skill', id: 'summarize', label: 'summarize', paramsPlaceholder: '<период>' },
      { type: 'text', text: ' за квартал и ' },
      { type: 'skill', id: 'review', label: 'review' },
      { type: 'text', text: ' ' },
      { type: 'mention', id: 'team', label: 'команде' },
      { type: 'text', text: ' ' },
      { type: 'search', trigger: '/', query: 'tr' },
    ];

    expect(docToSegments(segmentsToDoc(value))).toEqual(value);
  });

  it('merges adjacent text', () => {
    const value: AiFieldInputValue = [
      { type: 'skill', id: 'a', label: 'a' },
      { type: 'text', text: 'x' },
      { type: 'text', text: 'y' },
    ];

    expect(docToSegments(segmentsToDoc(value))).toEqual([
      { type: 'skill', id: 'a', label: 'a' },
      { type: 'text', text: 'xy' },
    ]);
  });

  it('keeps an empty paramsPlaceholder: it means the locale default', () => {
    const value: AiFieldInputValue = [{ type: 'skill', id: 'a', label: 'a', paramsPlaceholder: '' }];

    expect(docToSegments(segmentsToDoc(value))).toEqual(value);
  });

  it('builds a single empty paragraph for an empty value', () => {
    expect(segmentsToDoc([])).toEqual({ type: 'doc', content: [{ type: 'paragraph', content: [] }] });
    expect(docToSegments(segmentsToDoc([]))).toEqual([]);
  });

  it('serializes without ReactNode fields', () => {
    expect(serializeSegments([{ type: 'mention', id: 'a', label: 'A', tooltip: 'x' }])).toBe(
      serializeSegments([{ type: 'mention', id: 'a', label: 'A' }]),
    );
  });

  it('treats whitespace-only text as empty', () => {
    expect(isValueEmpty([{ type: 'text', text: '  \n ' }])).toBe(true);
    expect(isValueEmpty([{ type: 'mention', id: 'a', label: 'A' }])).toBe(false);
  });
});

describe('segments ⇄ text (secure)', () => {
  it('keeps only text segments', () => {
    const value: AiFieldInputValue = [
      { type: 'text', text: 'sk-' },
      { type: 'skill', id: 'a', label: 'a' },
      { type: 'search', trigger: '@', query: 'x' },
      { type: 'text', text: '42' },
    ];

    expect(segmentsToText(value)).toBe('sk-42');
    expect(segmentsToText([])).toBe('');
  });

  it('wraps text into one segment, empty string into empty value', () => {
    expect(textToSegments('a/b@c')).toEqual([{ type: 'text', text: 'a/b@c' }]);
    expect(textToSegments('')).toEqual([]);
  });

  it('drops line breaks for the single-line field only', () => {
    const value: AiFieldInputValue = [
      { type: 'text', text: 'line-1\r\n' },
      { type: 'mention', id: 'a', label: 'A' },
      { type: 'text', text: 'line-2' },
    ];

    expect(toSecureValue(value, true)).toEqual([{ type: 'text', text: 'line-1\r\nline-2' }]);
    expect(toSecureValue(value, false)).toEqual([{ type: 'text', text: 'line-1line-2' }]);
    expect(toSecureValue([{ type: 'text', text: '\n' }], false)).toEqual([]);
  });
});
