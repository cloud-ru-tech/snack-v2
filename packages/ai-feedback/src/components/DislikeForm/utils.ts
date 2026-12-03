import { TEST_IDS as FIELD_TEST_IDS } from '@ds/fields';
import { CSSProperties } from 'react';

import { FORM_STATE } from '../../constants';
import { FormState } from '../../types';

export type CommentBounds = {
  field: number;
  scroll: number;
};

/** loading и error сохраняются. Иначе форма ready, если так передано, выбрана причина или в комментарии есть текст. */
export function resolveFormState(state: FormState, comment: string, hasReason: boolean): FormState {
  if (state === FORM_STATE.Loading || state === FORM_STATE.Error) {
    return state;
  }

  if (state === FORM_STATE.Ready || hasReason || comment.trim().length > 0) {
    return FORM_STATE.Ready;
  }

  return FORM_STATE.Default;
}

export function commentBoxStyle(bounds: CommentBounds | undefined): CSSProperties | undefined {
  if (bounds == null) {
    return undefined;
  }

  return {
    '--dislike-comment-max': `${bounds.field}px`,
    '--dislike-comment-scroll-max': `${bounds.scroll}px`,
  } as CSSProperties;
}

function parseCssLength(value: string): number {
  const parsed = Number.parseFloat(value);

  return Number.isNaN(parsed) ? 0 : parsed;
}

function readPadding(style: CSSStyleDeclaration | null, edge: 'Top' | 'Bottom'): number {
  if (style == null) {
    return 0;
  }

  return parseCssLength(style[`padding${edge}`]);
}

function readEdge(style: CSSStyleDeclaration, edge: 'Top' | 'Bottom'): number {
  return parseCssLength(style[`padding${edge}`]) + parseCssLength(style[`border${edge}Width`]);
}

function siblingSpan(start: Element | null, next: 'previousElementSibling' | 'nextElementSibling'): number {
  let total = 0;
  let node = start;

  while (node instanceof HTMLElement) {
    const style = getComputedStyle(node);

    total += node.getBoundingClientRect().height;
    total += parseCssLength(style.marginTop);
    total += parseCssLength(style.marginBottom);
    node = node[next];
  }

  return total;
}

/** Отступы листа вокруг формы. Не зависят от высоты поля. */
function measureSpaceAroundForm(dialog: HTMLElement, form: HTMLElement): { above: number; below: number } {
  let above = 0;
  let below = 0;
  let node: HTMLElement | null = form;

  while (node != null && node !== dialog) {
    const style = getComputedStyle(node);
    const parent: HTMLElement | null = node.parentElement;

    above += siblingSpan(node.previousElementSibling, 'previousElementSibling');
    below += siblingSpan(node.nextElementSibling, 'nextElementSibling');
    above += parseCssLength(style.marginTop);
    below += parseCssLength(style.marginBottom);

    if (parent instanceof HTMLElement) {
      const parentStyle = getComputedStyle(parent);
      above += readEdge(parentStyle, 'Top');
      below += readEdge(parentStyle, 'Bottom');
    }

    node = parent;
  }

  return { above, below };
}

/**
 * Верхняя граница поля в листе: само поле растёт, пока лист не упирается в экран.
 * Выше этой границы прокрутка остаётся внутри поля.
 */
export function measureCommentBounds(field: HTMLElement, form: HTMLElement, viewportHeight: number): CommentBounds {
  const fieldRect = field.getBoundingClientRect();
  const formRect = form.getBoundingClientRect();
  const dialog = field.closest('[role="dialog"]');
  const spaceAroundForm = dialog instanceof HTMLElement ? measureSpaceAroundForm(dialog, form) : { above: 0, below: 0 };
  const aboveInForm = Math.max(fieldRect.top - formRect.top, 0);
  const belowInForm = Math.max(formRect.bottom - fieldRect.bottom, 0);
  const available = viewportHeight - spaceAroundForm.above - spaceAroundForm.below - aboveInForm - belowInForm;
  const fieldMax = Math.max(available, parseCssLength(getComputedStyle(field).minHeight));
  const scroll = field.querySelector(`[data-test-id="${FIELD_TEST_IDS.fieldTextAreaScrollArea}"]`);
  const scrollRect = scroll instanceof HTMLElement ? scroll.getBoundingClientRect() : fieldRect;
  const contentStyle =
    scroll instanceof HTMLElement && scroll.parentElement != null ? getComputedStyle(scroll.parentElement) : null;
  const containerStyle =
    scroll instanceof HTMLElement && scroll.parentElement?.parentElement != null
      ? getComputedStyle(scroll.parentElement.parentElement)
      : null;
  const paddingBelow = readPadding(contentStyle, 'Bottom') + readPadding(containerStyle, 'Bottom');
  const scrollMax = Math.max(fieldMax - Math.max(scrollRect.top - fieldRect.top, 0) - paddingBelow, 0);

  return { field: fieldMax, scroll: scrollMax };
}
