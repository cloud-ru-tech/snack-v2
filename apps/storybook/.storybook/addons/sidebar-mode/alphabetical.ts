import { API_PreparedIndexEntry, API_PreparedStoryIndex } from 'storybook/internal/types';

import { categoriesForDomain, resolveCategoryId } from '../../../../docs/src/config/categories';
import { DOMAINS, resolveDomain } from '../../../../docs/src/config/domains';

const STORY_PKG_RE = /(?:^|[\\/])packages[\\/]([^\\/]+)[\\/]stories[\\/]/;

/**
 * Категории реестра, которые в алфавитном режиме выносятся из раздела домена в собственный
 * раздел сразу после него: служебные и приватные пакеты не смешиваются с компонентами.
 */
const SEPARATE_SECTIONS: Readonly<Record<string, string>> = { foundation: 'Foundation' };

/** Сегмент домена в исходном `meta.title` до группировки (`Components/Button`). */
const LEGACY_DOMAIN_SEGMENT = 'Components';

type PackageEntry = {
  entry: API_PreparedIndexEntry;
  order: number;
  pkg: string;
  /** Сегменты title без группировочной шапки (домен + категория). */
  rest: string[];
};

/**
 * Удаляет из title группировочную шапку: сегмент домена (`Snack`, `Uikit Product`, легаси
 * `Components`) и, если за ним идёт категория этого домена, — сегмент категории.
 * Остаток начинается с имени пакета/компонента, как в исходном `meta.title`.
 */
function stripGrouping(title: string): string[] {
  const [first, ...rest] = title.split('/');
  if (first === LEGACY_DOMAIN_SEGMENT) return rest;
  const domain = DOMAINS.find(d => d.storybookLabel === first);
  if (!domain) return [first, ...rest];
  const isCategory = categoriesForDomain(domain.id).some(c => c.label === rest[0]);
  return isCategory && rest.length > 1 ? rest.slice(1) : rest;
}

const byLabel = (a: string, b: string) => a.localeCompare(b, 'en', { sensitivity: 'base' });

/**
 * Глубина, на которой сегмент title однозначно указывает на пакет. Обычно это 0 —
 * `Button/...` принадлежит только `@ds/button`. Но несколько пакетов могут делить общий
 * группировочный сегмент (`Layout/Header`, `Layout/Header Legacy`, `Layout/Layout`) — тогда
 * узлом пакета считается первый собственный сегмент. Если пути пакета расходятся раньше, чем
 * становятся уникальными, возвращается 0 (узел будет уточнён именем пакета).
 */
function packageDepth(paths: string[][], pkg: string, ownersByPrefix: Map<string, Set<string>>): number {
  const minLength = Math.min(...paths.map(path => path.length));
  for (let depth = 0; depth < minLength; depth++) {
    const prefixes = new Set(paths.map(path => path.slice(0, depth + 1).join('/')));
    if (prefixes.size > 1) return 0;
    const owners = ownersByPrefix.get([...prefixes][0]);
    if (owners?.size === 1 && owners.has(pkg)) return depth;
  }
  return 0;
}

/** Плоские заголовки пакетов одного раздела: `<узел пакета>/<хвост>` без категорий. */
function flattenDomain(items: PackageEntry[]): { item: PackageEntry; label: string; tail: string[] }[] {
  const pathsByPkg = new Map<string, string[][]>();
  const ownersByPrefix = new Map<string, Set<string>>();
  for (const { pkg, rest } of items) {
    pathsByPkg.set(pkg, [...(pathsByPkg.get(pkg) ?? []), rest]);
    rest.forEach((_, depth) => {
      const key = rest.slice(0, depth + 1).join('/');
      ownersByPrefix.set(key, (ownersByPrefix.get(key) ?? new Set<string>()).add(pkg));
    });
  }

  const depthByPkg = new Map<string, number>();
  pathsByPkg.forEach((paths, pkg) => depthByPkg.set(pkg, packageDepth(paths, pkg, ownersByPrefix)));

  const pkgsByLabel = new Map<string, Set<string>>();
  for (const { pkg, rest } of items) {
    const label = rest[depthByPkg.get(pkg) ?? 0];
    pkgsByLabel.set(label, (pkgsByLabel.get(label) ?? new Set<string>()).add(pkg));
  }

  return items
    .map(item => {
      const depth = depthByPkg.get(item.pkg) ?? 0;
      const head = item.rest[depth];
      // Узел всё же совпал у разных пакетов — уточняется именем папки, иначе дерево их объединит.
      const label = (pkgsByLabel.get(head)?.size ?? 0) > 1 ? `${head} (${item.pkg})` : head;
      return { item, label, tail: item.rest.slice(depth + 1) };
    })
    .sort((a, b) => byLabel(a.label, b.label) || a.item.order - b.item.order);
}

/**
 * Перестраивает индекс manager'а в алфавитный вид: разделы — домены (`Snack`, `Uikit Product`,
 * `AI`, …) в порядке реестра доменов, категории из `SEPARATE_SECTIONS` (`Foundation`) — отдельным
 * разделом сразу после своего домена; внутри раздела — плоский список пакетов по алфавиту без
 * категорий: `Snack/Actions/Button/Button` → `Snack/Button/Button`.
 *
 * Меняется только `title` записей и их порядок — дерево сайдбара Storybook строит из title,
 * а `id` записей остаются прежними (story ID, URL, e2e-хелперы не затрагиваются).
 * Записи не из `packages/*` (Introduction) остаются сверху без изменений.
 */
export function toAlphabeticalIndex(index: API_PreparedStoryIndex): API_PreparedStoryIndex {
  const other: API_PreparedIndexEntry[] = [];
  const bySection = new Map<string, PackageEntry[]>();

  Object.values(index.entries).forEach((entry, order) => {
    const pkg = entry.importPath.match(STORY_PKG_RE)?.[1];
    const rest = pkg ? stripGrouping(entry.title) : [];
    if (!pkg || rest.length === 0) {
      other.push(entry);
      return;
    }
    const domain = resolveDomain(pkg);
    const categoryId = resolveCategoryId(domain.id, pkg);
    const section = (categoryId ? SEPARATE_SECTIONS[categoryId] : undefined) ?? domain.storybookLabel;
    bySection.set(section, [...(bySection.get(section) ?? []), { entry, order, pkg, rest }]);
  });

  const entries: API_PreparedStoryIndex['entries'] = {};
  for (const entry of other) entries[entry.id] = entry;
  // Порядок разделов: домены по реестру, выделенные категории — сразу после своего домена.
  const sections = DOMAINS.flatMap(domain => [
    domain.storybookLabel,
    ...categoriesForDomain(domain.id).flatMap(c => SEPARATE_SECTIONS[c.id] ?? []),
  ]);
  for (const section of new Set(sections)) {
    for (const { item, label, tail } of flattenDomain(bySection.get(section) ?? [])) {
      entries[item.entry.id] = { ...item.entry, title: [section, label, ...tail].join('/') };
    }
  }

  return { ...index, entries };
}
