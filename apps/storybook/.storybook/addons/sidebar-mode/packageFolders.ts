import { sanitize } from 'storybook/internal/csf';
import { API_PreparedStoryIndex } from 'storybook/internal/types';

import { categoriesForDomain } from '../../../../docs/src/config/categories';
import { DOMAINS } from '../../../../docs/src/config/domains';

const STORY_PKG_RE = /(?:^|[\\/])packages[\\/]([^\\/]+)[\\/]stories[\\/]/;

/** Индекс сегмента title, на котором стоит узел пакета (верхний уровень раздела). */
export type PackageLevel = (title: string[]) => number;

/** Алфавитный режим: `<Раздел>/<Пакет>/…`. */
export const alphabeticalLevel: PackageLevel = () => 1;

/**
 * Режим категорий: `<Домен>/<Категория>/<Пакет>/…` у доменов с категориями,
 * `<Домен>/<Пакет>/…` у плоских (Site).
 */
export const categoriesLevel: PackageLevel = ([first, second]) => {
  const domain = DOMAINS.find(d => d.storybookLabel === first);
  const hasCategory = domain !== undefined && categoriesForDomain(domain.id).some(c => c.label === second);
  return hasCategory ? 2 : 1;
};

type Parsed = { id: string; segments: string[]; depth: number };

/** Записи пакетов, сгруппированные по узлу пакета (`<раздел>/…/<пакет>`). */
function groupByPackageNode(index: API_PreparedStoryIndex, level: PackageLevel): Map<string, Parsed[]> {
  const nodes = new Map<string, Parsed[]>();
  for (const entry of Object.values(index.entries)) {
    if (!STORY_PKG_RE.test(entry.importPath)) continue;
    const segments = entry.title.split('/');
    const depth = level(segments);
    const key = segments.slice(0, depth + 1).join('/');
    nodes.set(key, [...(nodes.get(key) ?? []), { id: entry.id, segments, depth }]);
  }
  return nodes;
}

/**
 * Убирает дублирующий уровень у пакета с одним одноимённым компонентом:
 * `…/Card/Card/Playground` → `…/Card/Playground`, `…/Card/Card/Examples/…` → `…/Card/Examples/…`.
 * Пакеты с несколькими компонентами (`Button` → `Button`, `ButtonGroup`) и с одним компонентом
 * под другим именем не трогаются. Меняется только `title`; `id` и порядок записей сохраняются.
 */
export function collapseSameNameComponent(
  index: API_PreparedStoryIndex,
  level: PackageLevel,
): { index: API_PreparedStoryIndex; collapsed: string[] } {
  const collapsed = [...groupByPackageNode(index, level)].filter(([, list]) =>
    list.every(({ segments, depth }) => segments.length > depth + 1 && segments[depth + 1] === segments[depth]),
  );
  if (collapsed.length === 0) return { index, collapsed: [] };

  const titles = new Map<string, string>();
  for (const [, list] of collapsed) {
    for (const { id, segments, depth } of list) {
      titles.set(id, [...segments.slice(0, depth + 1), ...segments.slice(depth + 2)].join('/'));
    }
  }

  const entries: API_PreparedStoryIndex['entries'] = {};
  for (const entry of Object.values(index.entries)) {
    const title = titles.get(entry.id);
    entries[entry.id] = title ? { ...entry, title } : entry;
  }
  return { index: { ...index, entries }, collapsed: collapsed.map(([key]) => key) };
}

/** id узла сайдбара по пути сегментов — так же, как его строит manager (`sanitize` по цепочке). */
function nodeId(segments: string[]): string {
  return segments.reduce<string>((parent, name) => sanitize(parent ? `${parent}-${name}` : name), '');
}

/**
 * id узлов пакетов верхнего уровня, которые Storybook нарисует узлом-компонентом: у пакета
 * только стори без подгрупп (Examples/Tests), все title заканчиваются на узле пакета.
 * Такой узел показывается с иконкой папки (см. folderIcons.ts), как остальные пакеты.
 */
export function topLevelComponentNodeIds(index: API_PreparedStoryIndex, level: PackageLevel): string[] {
  return [...groupByPackageNode(index, level).values()]
    .filter(list => list.every(({ segments, depth }) => segments.length === depth + 1))
    .map(list => nodeId(list[0].segments));
}
