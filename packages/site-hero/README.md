# Hero

`@ds/site-hero` — Первый экран страницы с заголовком, действиями и навигацией.

Первый экран продуктовой страницы, каталога или раздела поддержки. Для текстового первого экрана достаточно передать `title`.

Для главной страницы с фоновым изображением и каруселью предложений используйте **HeroMain**.

## Когда использовать

На странице продукта Hero показывает название сервиса, иллюстрацию и действия. На обзорной странице он знакомит с разделом и может содержать ссылки на его части.

## Анатомия

### Раскладка

| `layout` | Содержимое |
| --- | --- |
| `split` (по умолчанию) | Текст слева, изображение справа. На планшете и телефоне изображение переходит под действия. |
| `centered` | Надзаголовок, заголовок, описание и действия выровнены по центру. Хлебные крошки у левого края. |

На планшете и телефоне кнопки `primaryAction` и `secondaryAction` занимают всю доступную ширину. Раскладку устройства задаёт `AdaptiveProvider` из `@ds/adaptive`. Размеры шрифтов, крошек и кнопок зависят также от платформы и плотности ближайшего провайдера темы.

### Изображение

В `split` пропс `media` принимает `src`, `alt` и `aspectRatio`. По умолчанию изображение занимает рамку 16:10. Для квадрата указывается `aspectRatio: 'square'`. Для декоративной иллюстрации подходит пустой `alt`.

### Заголовок, теги и действия

`title` выводится как заголовок страницы `h1`. Над ним расположен `subtitle`, под ним — `description`. Строки с HTML проходят через `RichText`. Для заголовка подходит строчная разметка, например `strong`, `em` и `br`.

Чтобы показать значок подсказки в конце заголовка, передай текст в `tooltipText`. Положение подсказки задаёт `tooltipPlacement`, например `top-end`. Подсказка открывается при наведении или фокусе с клавиатуры. На сенсорном экране нажми на значок.

В `tags` можно передать несколько компонентов `PromoTag` в одном фрагменте. При нехватке ширины теги переходят на следующую строку.

В обеих раскладках `pageActions={{ saved, onSavedChange }}` показывает кнопку «Добавить в закладки» справа от хлебных крошек над содержимым Hero. На планшете и телефоне видна только иконка. Если крошек нет, кнопка остаётся у правого края.

При нажатии Hero вызывает `onSavedChange(true)` для добавления закладки или `onSavedChange(false)` для снятия. Приложение сохраняет изменение и показывает уведомления. Оно обновляет `pageActions.saved` только после успешной записи. Если значение равно `true`, подпись кнопки меняется на «В закладках».

В `primaryAction` и `secondaryAction` поле `href` создаёт ссылку, а `onClick` задаёт обработчик. Для недоступного действия используется `disabled`.

Действия и хлебные крошки поддерживают относительные адреса, якоря и ссылки со схемами `https:`, `http:`, `mailto:` и `tel:`. При недопустимом адресе действие отключается, а крошка отображается обычным текстом.

Передай в `navBar` настройки компонента `NavBar` из `@ds/site-navbar`. Каждый пункт в `items` содержит подпись `label` и `id` раздела страницы. Для начального выбора задай `defaultActiveId`, для управляемого — `activeId`. Чтобы панель оставалась видна при прокрутке, включи `sticky`. Если у страницы есть фиксированная шапка, укажи её высоту в пикселях через `topOffset`. Hero также принимает в `navBar` собственную панель как React-элемент.

### Фон и тема

`background` задаёт фон внешней секции, `contentBackground` — фон блока с содержимым. Оба принимают CSS-значение свойства `background`, в том числе цвет, градиент или изображение. В `centered` по умолчанию используется тёмная тема содержимого. На светлом фоне можно передать `colorScheme='light'`.

## Установка

```bash
pnpm add @ds/site-hero
```

```ts
import { Hero } from '@ds/site-hero'
```

## Примеры использования

### Продукт с иллюстрацией

```tsx
import { Hero } from '@ds/site-hero';

export function Product() {
  return (
    <Hero
      title='Evolution Compute'
      description='Виртуальные машины для приложений и сервисов.'
      media={{
        src: 'https://cdn.cloud.ru/backend/video/main-page/lk_evolution_compute_preview.webp',
        alt: 'Панель управления виртуальными машинами',
        aspectRatio: '16/10',
      }}
      primaryAction={{ label: 'Подключить', href: 'https://console.cloud.ru/' }}
      secondaryAction={{ label: 'Документация', href: 'https://cloud.ru/docs/' }}
    />
  );
}
```

### Страница поддержки

```tsx
import { Hero } from '@ds/site-hero';

export function Support() {
  return (
    <Hero
      layout='centered'
      subtitle='Техническая поддержка'
      title='Наша забота о вас 24/7'
      description='Решение вашей проблемы — всегда в приоритете. Ответим на все вопросы, объясним, как легко и быстро настроить продукты.'
      breadcrumbs={[
        { id: 'home', label: 'Главная', href: 'https://cloud.ru/' },
        { id: 'support', label: 'Поддержка' },
      ]}
      primaryAction={{ label: 'Связаться с поддержкой', href: 'https://cloud.ru/support' }}
    />
  );
}
```

### Каталог с навигацией

```tsx
import { Hero } from '@ds/site-hero';

export function Catalog() {
  return (
    <>
      <Hero
        title='Сервисы'
        description='Облачная инфраструктура и сервисы для разработки.'
        navBar={{
          'aria-label': 'Разделы каталога',
          items: [
            { id: 'catalog-compute', label: 'Вычисления' },
            { id: 'catalog-storage', label: 'Хранение' },
          ],
          defaultActiveId: 'catalog-compute',
        }}
      />
      <h2 id='catalog-compute'>Вычисления</h2>
      <p>Виртуальные машины и контейнеры.</p>
      <h2 id='catalog-storage'>Хранение</h2>
      <p>Объектное и блочное хранилища.</p>
    </>
  );
}
```

## Props

**HeroProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `background` | `Background<string \| number>` | — | CSS-фон секции на всю ширину страницы. |
| `breadcrumbs` | `Item` | — | Путь к текущей странице. Последний пункт обозначает текущую страницу. |
| `className` | `string` | — | CSS-класс секции. |
| `colorScheme` | `"dark"` \| `"light"` | — | Тема контента. По умолчанию centered использует тёмную тему, split наследует тему страницы. |
| `contentBackground` | `Background<string \| number>` | — | CSS-фон внутри полей секции, например цвет или изображение с позицией и размером. |
| `data-test-id` | `string` | `hero` | Идентификатор для поиска элемента в автотестах. |
| `description` | `string` | — | Описание под заголовком. Поддерживает HTML-разметку. |
| `id` | `string` | — | HTML-идентификатор секции. |
| `layout` | `"centered"` \| `"split"` | `split` | Раскладка первого экрана. По умолчанию `split`. |
| `media` | `HeroMedia` | — | Иллюстрация рядом с текстом на desktop и под действиями на tablet и mobile. |
| `navBar` | `NavBarProps` | — | Настройки NavBar со ссылками на разделы страницы или собственная панель навигации. |
| `pageActions` | `HeroPageActionOptions` | — | Настройки кнопки «Добавить в закладки» в верхней строке. |
| `primaryAction` | `HeroAction` | — | Основное действие. |
| `secondaryAction` | `HeroAction` | — | Вторичное действие. Может использоваться отдельно. |
| `subtitle` | `string` | — | Надзаголовок со строчной HTML-разметкой. |
| `tags` | `ReactNode` | — | Теги перед заголовочным блоком, например несколько элементов PromoTag. |
| `title` | `string` | — | Заголовок страницы (h1). Поддерживает строчную HTML-разметку. |
| `tooltipPlacement` | `"bottom"` \| `"bottom-end"` \| `"bottom-start"` \| `"left"` \| `"left-end"` \| `"left-start"` \| `"right"` \| `"right-end"` \| `"right-start"` \| `"top"` \| `"top-end"` \| `"top-start"` | — | Положение подсказки относительно значка. По умолчанию `top`. |
| `tooltipText` | `string` | — | Текст подсказки в конце заголовка. Если текст пустой, значок скрыт. |

#### Related types

**HeroAction**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `disabled` | `boolean \| undefined` | — | Отключить действие и исключить его из порядка обхода клавишей Tab. |
| `href` | `string \| undefined` | — | Адрес перехода. Без него действие отображается кнопкой. |
| `icon` | `string \| number \| boolean \| ReactElement<any, string \| JSXElementConstructor<any>> \| Iterable<ReactNode> \| ReactPortal \| null \| undefined` | — | Иконка перед подписью. |
| `label` | `string` | — | Подпись действия. |
| `onClick` | `((event: MouseEvent<HTMLElement>) => void) \| undefined` | — | Обработчик нажатия на кнопку или ссылку. |
| `target` | `string \| undefined` | — | Цель ссылки, например `_blank`. |

- `HeroAspectRatio` = `"16/10"` \| `"square"`

**HeroMedia**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `alt` | `string` | — | Описание изображения. Для декоративной иллюстрации передайте пустую строку. |
| `aspectRatio` | `"16/10"` \| `"square"` | — | Пропорции контейнера. По умолчанию `16/10`. |
| `src` | `string` | — | Адрес изображения. |

**HeroPageActionOptions**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onSavedChange` | `(saved: boolean) => void` | — | При нажатии передаёт приложению новое значение. Кнопка обновится после изменения saved. |
| `saved` | `boolean` | — | Показывает, добавлена ли страница в закладки. |

## HeroMain

Hero главной страницы с фоновым изображением и промокаруселью.

Главный экран сайта с заголовком, подзаголовком и каруселью промопредложений.

### Примеры использования

#### Главный экран

```tsx
import { useAdaptiveLayout } from '@ds/adaptive';
import { HeroMain } from '@ds/site-hero';

import { BACKGROUND, getDemoPromos, SUBTITLE, TITLE } from './fixtures';

export function HeroMainDemo() {
  const { layoutType } = useAdaptiveLayout();

  return <HeroMain title={TITLE} subtitle={SUBTITLE} backgroundImage={BACKGROUND} promos={getDemoPromos(layoutType)} />;
}
```

### Props

**HeroMainProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `actions` | `ReactNode` | — | Кнопки под подзаголовком. |
| `autoSwipe` | `number` | `5` | Интервал автоматического перелистывания в секундах. По умолчанию 5. Значение 0 отключает автопрокрутку. |
| `backgroundImage` | `string` | — | URL фонового изображения. Заполняет весь hero с сохранением пропорций. |
| `className` | `string` | — | CSS-класс корневой секции. |
| `container` | `"new"` \| `"old"` | `new` | Ширина контента и отступы, как у SectionBasic. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `facts` | `HeroFact` | — | Факты под кнопками. |
| `id` | `string` | — | HTML-атрибут id секции. |
| `promos` | `HeroPromo` | `[]` | До шести промокарточек. При ширине от 1280 px видны две карточки, ниже — одна. |
| `showCompactBackgroundFade` | `boolean` | `false` | Включает нижний градиент на высоком desktop. При высоте hero до 680 px он включается автоматически. |
| `state` | `{ page: number; onChange(page: number): void; }` | — | Состояние карусели для управления извне. Номер страницы начинается с нуля. |
| `subtitle` | `string` | — | Подзаголовок под основным заголовком. |
| `title` | `string` | — | Основной заголовок. Поддерживает строчную HTML-разметку. |

##### Related types

**HeroFact**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `caption` | `string` | — | Подпись к значению. |
| `value` | `string` | — | Значение показателя. |

**HeroPromo**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `description` | `string \| undefined` | — | Краткое описание промокарточки. |
| `disabled` | `boolean \| undefined` | — | Отключает взаимодействие с промокарточкой. |
| `href` | `string \| undefined` | — | Адрес перехода. Без href карточка с onClick становится кнопкой. |
| `id` | `string` | — | Стабильный идентификатор промокарточки. |
| `image` | `string \| undefined` | — | URL иллюстрации. Кадрирование зависит от layoutType. |
| `imageAlt` | `string \| undefined` | — | Альтернативный текст иллюстрации. По умолчанию изображение декоративное. |
| `onClick` | `((event: MouseEvent<HTMLAnchorElement \| HTMLButtonElement>) => void) \| undefined` | — | Обработчик нажатия на промокарточку. |
| `showButton` | `boolean \| undefined` | — | Показывает подпись «Подробнее» с шевроном вправо на компьютере и планшете. По умолчанию включена. |
| `target` | `HTMLAttributeAnchorTarget \| undefined` | — | Целевое окно ссылки. |
| `title` | `string` | — | Заголовок промокарточки. |

### Данные и композиция

Передайте заголовок в `title`, подзаголовок в `subtitle`, фоновое изображение в `backgroundImage`. Слот `actions` принимает кнопки, а массив `facts` — пары `value` и `caption`. Кнопки и факты видны независимо от выбранной страницы карусели.

До шести элементов `promos` попадают в карусель. Передайте `href`, чтобы вся карточка стала ссылкой, или `onClick` для кнопки. На desktop и tablet внизу карточки видна подпись «Подробнее» с шевроном вправо. Она ведёт туда же, куда и карточка. Чтобы скрыть её у отдельного предложения, задайте ему `showButton: false`. Декоративная иллюстрация имеет пустой альтернативный текст. Передайте `imageAlt`, если изображение дополняет описание.

### Адаптивность и тема

`AdaptiveProvider` задаёт раскладку. От 1280 px карусель показывает по две карточки, на 1024–1279 px — по одной между стрелками. На tablet и mobile видна одна карточка. Все карточки принимают высоту самой высокой и показывают текст целиком. На компьютере и планшете изображение размером 224 × 154 px находится слева от текста. На телефоне изображение размером 112 × 77 px расположено сверху. Под ним с отступом 12 px идёт текст на всю внутреннюю ширину карточки.

`container="new"` ограничивает ширину контента до 1760 px, `container="old"` — до 1216 px. На компьютере боковые отступы составляют 48 и 112 px соответственно, на планшете — 24 и 40 px. Ширина старого контейнера на планшете ограничена 991 px с учётом отступов. На телефоне отступы составляют 16 px.

HeroMain оставляет 16 px до следующей секции. Если на странице есть шапка, задайте её высоту через CSS-переменную `--hero-header-height` на секции или её предке. По умолчанию это `0px`. Секция занимает до 800 px доступной высоты и растёт, если содержимому нужно больше места.

Секция использует тёмную тему. На tablet и mobile градиент под текстом включён автоматически. На desktop градиент появляется при высоте секции до 680 px включительно. Чтобы показать его и при большей высоте, передайте `showCompactBackgroundFade`.

### Карусель

На desktop используются стрелки и пагинация, на tablet и mobile — свайп и пагинация. Число страниц вычисляется по количеству карточек и текущей раскладке. Для единственной страницы элементы перелистывания скрыты.

Передайте `state={{ page, onChange }}` для управления страницей извне. По умолчанию карусель управляет состоянием сама. При смене раскладки карусель сохраняет фокус на выбранной карточке. При сокращении списка карусель выбирает ближайшую доступную страницу.

По умолчанию активный сегмент пагинации заполняется за пять секунд и карусель переходит на следующую страницу. Передайте интервал в секундах через `autoSwipe` или задайте `autoSwipe={0}` для ручного управления. После нажатия стрелки, выбора сегмента или свайпа отсчёт начинается заново.

При наведении, фокусе с клавиатуры, удержании пальцем или переходе в другую вкладку отсчёт приостанавливается и затем продолжается с того же места. При `prefers-reduced-motion: reduce` страницы переключаются вручную с плавным изменением прозрачности. Названия элементов управления локализуются через `siteHeroLocale`.

## HeroWebinar

Первый экран вебинара с регистрацией, записью и материалами.

Первый экран страницы вебинара показывает его статус, дату, спикеров и доступное участнику действие.

### Примеры использования

#### Запись вебинара

```tsx
import { HeroWebinar } from '@ds/site-hero';

import { VIDEO } from '../../../site-media/demos/fixtures';

export function Recording() {
  return (
    <HeroWebinar
      data-test-id='webinar-recording-demo'
      title='Как запустить виртуальную машину'
      status='record'
      formatLabel='Вебинар'
      dateLabel='15 октября 2026'
      speakers={[{ name: 'Мария Иванова', description: 'Архитектор облачных решений' }]}
      video={VIDEO}
      sticky={false}
    />
  );
}
```

#### Материалы завершённого вебинара без записи

```tsx
import { Button } from '@ds/button';
import { LocaleProvider } from '@ds/locale';
import { HeroWebinar, type HeroWebinarProps } from '@ds/site-hero';
import { useState } from 'react';

import styles from './styles.module.scss';

const MATERIALS = ['Презентация', 'Код примеров', 'Чек-лист'];

type MaterialsProps = Pick<HeroWebinarProps, 'poster' | 'video' | 'startTime' | 'sticky'>;

export function Materials({ poster, video, startTime, sticky = false }: MaterialsProps) {
  const [saved, setSaved] = useState(false);
  const [requested, setRequested] = useState<string[]>([]);
  const [showSelectionError, setShowSelectionError] = useState(false);

  return (
    <LocaleProvider lang='ru-RU'>
      <HeroWebinar
        data-test-id='webinar-materials-demo'
        title='PostgreSQL под нагрузкой'
        status={video ? 'record' : 'noRecord'}
        dateLabel='29 сентября, 11:00 мск'
        poster={poster}
        video={video}
        startTime={startTime}
        speakers={[
          { name: 'Мария Иванова', description: 'Архитектор облачных решений' },
          { name: 'Алексей Петров', description: 'Инженер баз данных' },
        ]}
        pageActions={{ saved, onSavedChange: setSaved }}
        formId='webinar-materials'
        sticky={sticky}
      />
      <section className={styles.section} data-sticky={sticky || undefined}>
        <h2 id='webinar-materials' className={styles.formAnchor}>
          Материалы вебинара
        </h2>
        {requested.length > 0 ? (
          <p role='status'>Запрос принят. Выбранные материалы — {requested.join(', ')}.</p>
        ) : (
          <form
            className={styles.form}
            aria-labelledby='webinar-materials'
            onSubmit={event => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const selected = MATERIALS.filter(material => data.has(material));
              if (!selected.length) {
                setShowSelectionError(true);
                return;
              }
              setRequested(selected);
            }}
          >
            <fieldset className={styles.choices}>
              <legend>Какие материалы нужны?</legend>
              {MATERIALS.map(material => (
                <label key={material}>
                  <input type='checkbox' name={material} defaultChecked onChange={() => setShowSelectionError(false)} />
                  {material}
                </label>
              ))}
              {showSelectionError && <span role='alert'>Выберите хотя бы один материал.</span>}
            </fieldset>
            <label className={styles.field}>
              Электронная почта
              <input name='email' type='email' autoComplete='email' required />
            </label>
            <Button data-test-id='webinar-materials-submit' type='submit' label='Получить материалы' />
          </form>
        )}
      </section>
    </LocaleProvider>
  );
}
```

В форме можно выбрать презентацию, код примеров и чек-лист. После отправки появится список запрошенных материалов. Данные формы обрабатываются локально. В Storybook пример «Запись с таймкодом и материалами» объединяет эту форму с MP4-плеером и начинает просмотр со второй секунды.

Разместите форму на странице и передайте ID её заголовка в `formId`. Например, `formId="form"` ведёт к регистрации, а `formId="form-materials"` — к форме запроса материалов. Обе кнопки материалов ведут к одному заголовку. Задайте заголовку формы `scroll-margin-top: 64px`, чтобы он был виден под закреплённой панелью. При переходе из hero компонент также учитывает фактическое положение панели.

В анонсе `registrationLink` задаёт адрес и подпись основной кнопки и имеет приоритет перед `formId`. Поддерживаются внешние ссылки и якоря. После успешной регистрации передайте `registered` в компонент.

### Props

**HeroWebinarProps**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `breadcrumbs` | `Item` | — | Путь к странице вебинара. |
| `className` | `string` | — | CSS-класс секции. |
| `data-test-id` | `string` | — | Идентификатор для поиска элемента в автотестах. |
| `dateLabel` | `string` | — | Дата и время в формате для показа участнику. |
| `durationLabel` | `string` | — | Подпись продолжительности вебинара. |
| `formId` | `string` | — | ID формы на странице. Показывает ссылку на регистрацию в анонсе или на материалы завершённого вебинара. |
| `formatLabel` | `string` | — | Подпись формата мероприятия. |
| `id` | `string` | — | Якорь секции. |
| `navigation` | `{ label: string; href: string; }[]` | — | Ссылки на разделы страницы. |
| `onAddToCalendar` | `(() => void)` | — | Добавляет мероприятие в календарь участника. |
| `onPlay` | `(() => void)` | — | Вызывается при первом запуске записи для текущего источника. |
| `pageActions` | `WebinarPageActionOptions` | — | Настройки кнопок «Поделиться» и «Добавить в закладки». |
| `poster` | `string` | — | Обложка вебинара. Для записи можно также задать video.poster. |
| `registered` | `boolean` | — | Управляемое состояние регистрации участника. |
| `registeredCount` | `number` | — | Число участников, зарегистрированных на вебинар. |
| `registrationLink` | `{ href: string; label: string; }` | — | Основная ссылка анонса. Ведёт на страницу регистрации или к форме по якорю. |
| `showStageGrid` | `boolean` | `true` | Показывать декоративный паттерн на фоне. По умолчанию true. |
| `speakers` | `WebinarSpeaker` | — | Спикеры вебинара. |
| `startAt` | `string` | — | Дата начала в ISO 8601 с часовым поясом. В анонсе включает обратный отсчёт. |
| `startTime` | `number` | — | Стартовая позиция записи MP4 или HLS в секундах. |
| `status` | `"announce"` \| `"noRecord"` \| `"record"` | — | Анонс, опубликованная запись или завершённый вебинар без записи. |
| `sticky` | `boolean` | `true` | Показывать компактную панель после прокрутки секции. По умолчанию true. |
| `title` | `string` | — | Заголовок страницы вебинара. |
| `video` | `VideoPlayerProps` | — | Источник записи и настройки SiteVideo. |

##### Related types

**WebinarPageActionOptions**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onSavedChange` | `(saved: boolean) => void` | — | При нажатии передаёт приложению новое значение. Кнопка обновится после изменения saved. |
| `saved` | `boolean` | — | Показывает, добавлена ли страница в закладки. |
| `shareUrl` | `string \| undefined` | — | Адрес вебинара для меню «Поделиться». По умолчанию используется адрес текущей страницы. |

**WebinarSpeaker**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `description` | `string \| undefined` | — | Должность и компания. |
| `name` | `string` | — | Имя и фамилия спикера. |
| `photo` | `string \| undefined` | — | URL фотографии. При отсутствии фотографии аватар показывает инициалы. |

### Смотри также

- **SiteVideo** — источники видео и управление воспроизведением.
### Состояния

| `status`   | Содержимое                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------------ |
| `announce` | Обложка и регистрация. После регистрации `onAddToCalendar` подключает действие для добавления события в календарь. |
| `record`   | Плеер `SiteVideo` воспроизводит источник из `video`.                                                               |
| `noRecord` | Обложка завершённого вебинара.                                                                                     |

Для завершённого вебинара передавайте `formId`, когда посетителю доступны материалы. Решение о показе формы и отправку данных берёт на себя страница вебинара.

Запись воспроизводится в первом экране. У MP4 и HLS `startTime` задаёт начальную позицию в секундах. Таймкод `t` в ссылке имеет приоритет. `onPlay` сообщает о первом запуске текущего источника, включая YouTube и Rutube.

Передайте `pageActions={{ saved, onSavedChange }}`, чтобы показать кнопки «Поделиться» и «Добавить в закладки». Без `pageActions` обе кнопки скрыты. На планшете и телефоне видны только иконки. На телефоне эти действия доступны только в верхней строке.

Верхняя строка и закреплённая панель показывают одно значение `saved`. При нажатии на закладку в любой из них `onSavedChange` получает новое значение. Приложение сохраняет изменение, обновляет `saved` после успешной записи и показывает уведомления о закладках.

Меню «Поделиться» позволяет отправить ссылку в Telegram или VK и скопировать её. По умолчанию используется адрес текущей страницы. Чтобы задать другой адрес, передайте `pageActions.shareUrl`. Для MP4 и HLS ссылка сохраняет текущую позицию воспроизведения.

### Навигация

Передайте в `navigation` ссылки на разделы страницы. Каждой ссылке с фрагментом должен соответствовать элемент с таким же `id`. При прокрутке секция обновляет активную ссылку. Параметр `sticky` управляет закреплённой панелью при прокрутке.
