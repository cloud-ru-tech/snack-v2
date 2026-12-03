# Figma integration

**Область действия:** работа с Figma-узлами компонентов — как источник дизайна и как база для генерации stories/tests/docs.

## Источники файлов

Используй ссылку из задачи. Для существующих компонентов сверяй `fileKey` и `nodeId` с `FIGMA_NODES` в `apps/docs/src/lib/figma.ts`. Запись в карте связывает пакет с макетом. Доступ к узлу и актуальность макета проверяются отдельно. Если доступ закрыт, верни только оси, подтверждённые приложенными материалами, и укажи, какую часть карты ещё нужно сверить.

## Карта `FIGMA_NODES`

Выбирай файл в `apps/docs/src/lib/` по имени пакета из `packages/<pkg>`.

| Пакет | Файл | Карта |
| --- | --- | --- |
| `site-*` | `figma-site.ts` | `SITE_FIGMA_NODES` |
| `ai-*` | `figma-ai.ts` | `AI_FIGMA_NODES` |
| `uikit-product-*` | `figma-uikit-product.ts` | `UIKIT_PRODUCT_FIGMA_NODES` |
| `icons` | `figma-icons.ts` | `ICONS_FIGMA_NODES` |
| Остальные | `figma-snack.ts` | `SNACK_FIGMA_NODES` |

Добавляй ключ пакета и его субкомпоненты в выбранную карту. `figma.ts` объединяет карты при экспорте `FIGMA_NODES`, поэтому запись в профильном файле сразу доступна через `figmaNode(pkg, sub?)`.

Пример записей в карте Snack

```ts
export const SNACK_FIGMA_NODES = {
  // single-component package: leaf-узел
  '<pkg>': { ...SNACK, nodeId: '<root-node-id>' },

  // multi-component package: root + sub-узлы по публичным компонентам
  '<multi-pkg>': {
    _: { ...SNACK, nodeId: '<root-node-id>' },        // страница пакета
    '<sub-component>': { ...SNACK, nodeId: '<id>' },  // отдельный субкомпонент
    // ...
  },
} as const;
```

Значение — либо `FigmaNodeRef` (один узел на пакет), либо объект `{ _: <root>, '<sub>': <ref>, ... }` для пакетов с несколькими публичными компонентами. Ключ `_` — узел по умолчанию, когда story title содержит только имя пакета.

Sub-ключ — kebab-case имени публичного субкомпонента (тот же сегмент, что в story title после имени пакета).

**Что класть в `nodeId`** — любой узел Figma:

- **canvas/page** (`<canvas name="stepper">`) — целая страница компонента, удобна для root `_` пакета.
- **frame / component_set** — конкретный вариант или субкомпонент. Удобно для sub-ключей.
- **отдельный component / instance** — точечный показ одного варианта.

Получить nodeId: ПКМ по узлу в Figma → Copy/Paste as → Copy link → из URL берётся `?node-id=A-B`. В `nodeId` пишется как `A-B` (или `A:B` — оба работают).

Range/несколько узлов сразу URL не поддерживает — либо положи общий родительский фрейм, либо разнеси на sub-ключи.

## Хелпер `figmaNode(pkg, sub?)`

Безопасный лукап с автоматическим fallback на `_`:

```ts
import { figmaNode } from '#docs/lib/figma'

figmaNode('<pkg>')                  // leaf-узел single-component пакета
figmaNode('<multi-pkg>')            // root `_` multi-component пакета
figmaNode('<multi-pkg>', '<sub>')   // sub-узел субкомпонента
```

Возвращает `FigmaNodeRef | undefined`. `<FigmaEmbed>` корректно обрабатывает `undefined` — рендерит `null`.

Для нового пакета добавь ключ с его именем.

## Figma MCP

Поддерживаются два сервера с одинаковым набором инструментов. В скиллах инструменты называются без префикса сервера (`get_metadata`, `get_variable_defs`) — вызывай через любой доступный. По умолчанию — remote: он не зависит от того, что открыто в Figma Desktop, и ре-чек идёт без участия человека. Local — запасной путь, когда remote упёрся в лимит или отвалилась авторизация.

| | remote (`figma-remote-mcp`, в проектной конфигурации каждого клиента) | local (Figma Desktop, Dev Mode MCP) |
|---|---|---|
| Подключение | общее для репо | `figma-local-mcp` в проектной конфигурации каждого клиента. Сервер включается в Dev Mode в Figma Desktop |
| Адресация | `fileKey` + `nodeId` из ссылки; выделение не видно и не нужно | активная вкладка Desktop; `nodeId` или текущее выделение |
| Нужно открыть файл | нет | да, нужная вкладка должна быть активной |
- Квоты зависят от клиента и учётной записи. При ограничении запросов проверяй сообщение инструмента или данные текущего пользователя.
| Ветка (`/design/<mainKey>/branch/<branchKey>/…`) | в `fileKey` передаётся `branchKey` | открыть ветку в Desktop |
| Нода не находится | проверить `fileKey` / `nodeId`; 403 на все вызовы — переподключить коннектор через `/mcp` | открыта другая вкладка — попросить пользователя открыть нужный файл |

| Tool | Даёт |
|------|------|
| `get_metadata` | Структура Frame/Component/Variant, x/y/width/height — ключевые axes |
| `get_design_context` | React+Tailwind-референс, token refs, padding/gap |
| `get_variable_defs` | Design tokens в terms `sn/*`; значения только в активном режиме переменных; принимает фрейм/компонент, не страницу |
| `get_screenshot` | PNG узла |
| `get_code_connect_map` / `add_code_connect_map` | Маппинг Figma ↔ код для Dev Mode проверяй по ответу инструмента для текущего узла |

### Диагностика чтения

- Квоты зависят от клиента и учётной записи. При ограничении запросов проверяй сообщение инструмента или данные текущего пользователя.
- **Ответ `use_figma` обрезается примерно на 20 КБ без ошибки** — обрезку видно только по оборванному JSON. Возвращать компактные структуры (id, имена), большие выборки дробить.
- Если `get_metadata` без `nodeId` вернул неполный список, запроси конкретную секцию или список страниц через доступный инструмент.
- **`children` узла с неактивной страницы неполные** — слои, которые в узле есть, читаются как отсутствующие; `page.loadAsync()` не помогает, нужен `await figma.setCurrentPageAsync(<страница узла>)`. Скалярные свойства (имена, размеры, `componentPropertyDefinitions`) читаются верно и без переключения. При расхождении чтений источник правды — рендер (`get_screenshot`).
- **Скрытые узлы внутри вложенных инстансов плагин не отдаёт** — сплошной обход такого поддерева делается REST-дампом.

### REST — без квоты MCP

REST использует токен Figma. В локальной среде токен можно получить из Keychain, если он там настроен. Квоты REST и MCP проверяются отдельно.

```bash
curl -s -H "X-Figma-Token: $(security find-generic-password -s figma-token -w 2>/dev/null)" \
  "https://api.figma.com/v1/files/<fileKey>/nodes?ids=<id1>,<id2>&depth=7" -o nodes.json
```

Если токена в Keychain нет, пользователь сохраняет его сам, подставив personal access token вместо `<TOKEN>`. Токен не запрашивать в чате и не подставлять в команды:

```bash
security add-generic-password -U -a "$USER" -s figma-token -w "<TOKEN>"
```

- Паддинги, `itemSpacing`, sizing, min/max, `clipsContent`, `boundVariables` — по каждой ноде. `depth` меньше 6 не доходит до вложенных обёрток, и вывод «обёрток нет» будет ложным.
- Значения приходят в дефолтном режиме файла.
- `devStatus` («Ready for dev») Plugin API не отдаёт — только REST `GET /v1/files/<key>?depth=4`.
- Комментарии макета MCP не отдаёт — только REST `GET /v1/files/<key>/comments`.
- Потребители переменной: дамп страниц `GET /v1/files/<key>/nodes?ids=<pageId>` + `grep` по `VariableID:<id>`.
- `/variables/local` требует скоупа, которого у токена нет (403).

**Значения токенов без Figma** — выгрузка переменных лежит в репо: `packages/figma-variables/tokens/` (коллекции `01_primitive` … `07_acrylic-suspended`, по файлу на режим). Для сверки значения токена по режимам читать её, а не тратить вызовы MCP.

**`search_design_system`** без скоупа возвращает пустой ответ. Ключ библиотеки Snack Ui Kit variables:
`includeLibraryKeys: ["lk-b63d451ff263ab2cee406b50cc14a7dcf27434534340dbe0bea73f4e0cbda5b5466e51213c627350cdf26db6c680fe3d98730103fbc176b4248d36befb8d8124"]`; ключи других библиотек — `get_libraries`.

## Чтение metadata → карта variants

Каждая variant-ось Figma-компонента → пропс React API. Правило простое:

- Frame name `<prefix><View><Appearance>` (если используется) → пара пропсов вида `view` × `appearance`.
- Variant-ось со значениями-перечислением (`size`, `placement`, `orientation`, …) → enum-пропс с тем же набором.
- Variant-ось boolean (`disabled`, `load`, `selected`, `expanded`, …) → boolean-пропс.
- Variant-ось «слот-композиция» (`labelOnly`/`iconBefore`/`iconOnly`/…) → разворачивается в slot-пропсы (`icon`, `iconPosition`, наличие `label`).

**Дефолт пропса не выводится из Figma.** Дефолтный вариант сета — просто верхний левый в сетке (не порядок слоёв и не порядок значений в селекторе), дизайнер его специально не выбирает. Дефолт берётся из легаси или решения по API; если он расходится с Figma — строка в «Зафиксированных решениях» плана.

### Оси Figma без пропса

Не каждая variant-ось становится пропсом. Эти оси в API **не** переносятся:

- `state` (`default`/`hovered`/`pressed`) и `focused` — клиентские состояния: hover/press через `stateLayer` (миксин `has-state-layer-as-child` из `@ds/materials`), фокус через `:focus-visible` (см. [figma-to-code.md](../../figma-to-code/references/figma-to-code.md)). В VisualMatrix не попадают — их снимает `interaction-states.png` (см. [visual-regression-standard.md](../../component-e2e-tests/references/visual-regression-standard.md)).
- `mobile` (boolean) — отдельная поверхность или mobile-дефолты, реализуется через `@ds/adaptive` (surface-swap / preset-defaults, см. [adaptive-components.md](../../component-development/references/adaptive-components.md)). Раскладку компонент читает из контекста, пропса нет.
- Ось из одного значения (`disabled=[false]`, `state=[default]`) — пропса нет, это остаток сборки мастера.
- Сеты, распиленные по размеру (`tabsHorizontalM` / `tabsHorizontalL`, `counterXs` / `counterS`), — одна ось `size`, значения берутся из суффикса имени сета.

**Каждая остальная ось Figma-компонента должна отражаться в VisualMatrix** (см. [stories-standard.md](../../component-story-set/references/stories-standard.md)).

## Figma-typo-мост

В Figma встречаются опечатки в именах variant'ов. Правило:

- В React API используем **корректное** имя.
- В `constants.ts` рядом со значением оставляем комментарий вида `// Figma variant: <axis>=<typo> (typo, корректное — <fixed>)`.
- В Code Connect mapping (когда подключим) — явно мапим опечатку в корректное значение.

## Размеры

Фиксированные размеры контейнера из Figma (например, height по `size`) проверяются визуально — baseline'ом VisualMatrix. Отдельный `Dimensions`-блок / `dimensions.spec.ts` не заводится (см. [e2e-testing-standard.md](../../component-e2e-tests/references/e2e-testing-standard.md)).

## Embed URLs

- Design URL (редактирование): `https://www.figma.com/design/<fileKey>/<fileName>?node-id=<id>&m=dev`
- Embed URL (iframe): `https://embed.figma.com/design/<fileKey>/<fileName>?node-id=<id>&embed-host=ds-docs`

Оба строит `figmaDesignUrl` / `figmaEmbedUrl` из `apps/docs/src/lib/figma.ts`.

## Workflow «Figma → пакет»

1. Взять ссылку на Frame/page компонента.
2. Получить `fileKey` и `nodeId` из URL (параметр `?node-id=<id>`).
3. Предложи запись в карте соответствующего пакета. Для multi-component пакета — объект с `_` (root) и sub-ключами.
4. Вызвать `get_metadata` для узла → построить карту axes.
5. Если нужны padding/gap/цвета — вызвать `get_variable_defs` и `get_design_context` по тому же `nodeId`.
6. Укажи расхождения токенов. Если задача включает реализацию, используй [figma-to-code](../../figma-to-code/SKILL.md).
7. Если задача включает обновление документации, используй [component-docs](../../component-docs/SKILL.md).

## Storybook Figma-аддон

Панель «Figma» в Storybook автоматически загружает узел из `FIGMA_NODES` по имени пакета из story `title`. Логика резолвера — общая с docs (`figmaNode`).

Скрыть панель на конкретной story/meta (например, для приватных пакетов или story без визуального дизайна):

```ts
const meta: Meta<typeof Component> = {
  // ...
  parameters: {
    figma: { disable: true },  // прячет таб «Figma» из bottom-panel
  },
}
```

То же самое работает для `parameters.readme.disable = true` — скрывает Readme-панель. Параметры наследуются: ставь на `meta` (для всех story файла) или per-story.

Override содержимого: `parameters.readme = { content: '<md>' }` подменяет README; `parameters.design` (`{ url } | { fileKey, fileName, nodeId } | string`) подменяет Figma-узел. `disable` приоритетнее любого override.

Когда уместно скрывать:

- **Figma** — приватные пакеты (`*-private`, utility без визуального дизайна) и пакеты без узла в `FIGMA_NODES`. Явный `disable` лучше empty-state.
- **Readme** — мета-демо и песочницы, не привязанные к публичному компоненту пакета.

## Запреты

- Не хардкодить `fileKey` / `nodeId` в MDX — только через `figmaNode(...)`.
- Не объявлять отдельные `FIGMA_<NAME>` константы — все узлы живут в `FIGMA_NODES` map'е.
- Не пробрасывать Figma-typos в React API.
- Не блокировать сборку при отсутствии узла — `figmaNode` возвращает `undefined`, `<FigmaEmbed>` рендерит `null`. Storybook-панель покажет empty-state. Если узла принципиально не будет (приватный пакет) — поставь `parameters.figma.disable = true`.

## Связанное

- [docs-structure.md](../../component-docs/references/docs-structure.md) — секция `## Figma` в MDX.
- [stories-standard.md](../../component-story-set/references/stories-standard.md) — VisualMatrix отражает Figma-axes.
- [e2e-testing-standard.md](../../component-e2e-tests/references/e2e-testing-standard.md) — `Dimensions` блок.
