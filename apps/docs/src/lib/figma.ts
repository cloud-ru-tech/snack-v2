import { AI_FIGMA_NODES } from './figma-ai';
import { ICONS_FIGMA_NODES } from './figma-icons';
import { SITE_FIGMA_NODES } from './figma-site';
import { SNACK_FIGMA_NODES } from './figma-snack';
import { UIKIT_PRODUCT_FIGMA_NODES } from './figma-uikit-product';

export const FIGMA_EMBED_HOST = 'ds-docs';

export type FigmaNodeRef = {
  fileKey: string;
  fileName: string;
  nodeId: string;
};

type NodeOrSub = FigmaNodeRef | Record<string, FigmaNodeRef>;

/**
 * Карта Figma-узлов по имени пакета (`packages/<pkg>`).
 *
 * Значение — либо `FigmaNodeRef` (один узел на пакет), либо объект-карта
 * `{ _: <root>, '<sub-component>': <ref>, ... }` для пакетов с несколькими публичными
 * компонентами. Ключ `_` — узел пакета по умолчанию (когда story title содержит только pkg).
 *
 * Sub-ключ — kebab-case имени публичного компонента в kebab-case (как сегмент story title).
 *
 * **Что класть в `nodeId`**. Любой узел Figma — embed-iframe одинаково отрисует:
 *   - **canvas/page** (целая страница компонента — `<canvas name="stepper">`). Самый широкий
 *     обзор: видно все оси/состояния. Удобно для root-узла `_` пакета.
 *   - **frame / component_set** (конкретный вариант, например `stepperFilledPrimary` или
 *     один subcomponent в нескольких variant'ах). Удобно для sub-ключа, чтобы embed открывался
 *     прямо на нужном субкомпоненте, а не на всей странице.
 *   - **отдельный component / instance** — точечный показ одного варианта.
 *
 * Получить nodeId узла: ПКМ по фрейму в Figma → Copy/Paste → Copy link → из URL берётся
 * параметр `?node-id=A-B`, в `nodeId` пишется как `A-B` (или `A:B` — оба формата работают).
 *
 * Range/несколько узлов сразу Figma в URL не поддерживает: либо положи родительский фрейм,
 * содержащий все нужные варианты, либо разнеси на несколько sub-ключей.
 *
 * Пример для пакета с несколькими публичными компонентами и явными sub-узлами:
 *
 * ```ts
 * stepper: {
 *   _: { ...SNACK, nodeId: '7499-214' },          // canvas-страница "stepper" — всё семейство
 *   step: { ...SNACK, nodeId: '7502-225' },       // конкретный фрейм Step (не страница)
 *   example: { ...SNACK, nodeId: '11487-86709' }, // фрейм с примером использования
 * }
 * ```
 */
// Формат комментариев: `// <pkg-or-sub> → <figma-node-name>`.
export const FIGMA_NODES = {
  ...AI_FIGMA_NODES,
  ...ICONS_FIGMA_NODES,
  ...SITE_FIGMA_NODES,
  ...SNACK_FIGMA_NODES,
  ...UIKIT_PRODUCT_FIGMA_NODES,
} as const satisfies Record<string, NodeOrSub>;

/**
 * Возвращает Figma-узел по имени пакета и опциональному sub-ключу.
 * `figmaNode('button')` — единственный узел пакета.
 * `figmaNode('toggles', 'checkbox')` — субкомпонент пакета.
 * `figmaNode('uikit-product-copy')` — корневой узел `_` пакета с субкомпонентами.
 */
function isLeaf(entry: NodeOrSub): entry is FigmaNodeRef {
  return typeof (entry as FigmaNodeRef).nodeId === 'string';
}

export function figmaNode(pkg: string, sub?: string): FigmaNodeRef | undefined {
  const entry = (FIGMA_NODES as Record<string, NodeOrSub>)[pkg];
  if (!entry) return undefined;
  if (isLeaf(entry)) return sub ? undefined : entry;
  return entry[sub ?? '_'];
}

export function figmaEmbedUrl({ fileKey, fileName, nodeId }: FigmaNodeRef): string {
  const params = new URLSearchParams({
    'node-id': nodeId,
    'embed-host': FIGMA_EMBED_HOST,
  });
  return `https://embed.figma.com/design/${fileKey}/${fileName}?${params}`;
}

export function figmaDesignUrl({ fileKey, fileName, nodeId }: FigmaNodeRef): string {
  const params = new URLSearchParams({
    'node-id': nodeId,
    m: 'dev',
  });
  return `https://www.figma.com/design/${fileKey}/${fileName}?${params}`;
}
