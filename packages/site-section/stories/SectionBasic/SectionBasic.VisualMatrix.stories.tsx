import { LAYOUT_TYPE, LayoutType } from '@ds/adaptive';
import {
  CONTAINER,
  SECTION_BACKGROUND_FILL,
  SECTION_CONTAINER_BACKGROUND_TYPE,
  SectionBasic,
  SectionBasicProps,
} from '@ds/site-section';
import { SECTION_TITLE_TYPE } from '@ds/site-section-title';
import { COLOR_SCHEME } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';
import { useId } from 'react';
import { fn } from 'storybook/test';

import { LayoutScope, StoryTable } from '#storybook/components';

import { ContentPlaceholder, DESCRIPTION, FILTERS, SAMPLE_IMAGE, TABS, TITLE } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof SectionBasic> = {
  title: 'Site/SectionBasic',
  component: SectionBasic,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof SectionBasic>;

type Column = { layoutType: LayoutType; width: number };
type Row = { label: string; props: Partial<SectionBasicProps> };

const BASE_COLUMNS: Column[] = [
  { layoutType: LAYOUT_TYPE.Desktop, width: 1440 },
  { layoutType: LAYOUT_TYPE.Tablet, width: 768 },
  { layoutType: LAYOUT_TYPE.Mobile, width: 360 },
];
const WIDE_COLUMN: Column[] = [{ layoutType: LAYOUT_TYPE.Desktop, width: 2000 }];

const HEADING = { title: TITLE, description: DESCRIPTION };
const FOOTER = { pagination: { total: 10, page: 1, onChange: fn() }, moreButton: { onClick: fn() } };
const OUTER_BACKGROUND = { fill: SECTION_BACKGROUND_FILL.BlueBackground };
const TRANSPARENT_CONTAINER = { type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg, fill: SECTION_BACKGROUND_FILL.Transparent };
const DARK_CONTAINER = { type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg, theme: { colorScheme: COLOR_SCHEME.Dark } };
const FULL_SECTION = {
  ...HEADING,
  tabBarItems: TABS,
  filterItems: FILTERS,
  ...FOOTER,
  background: OUTER_BACKGROUND,
};

const CONTAINER_ROWS: Row[] = [
  { label: 'new · все слоты', props: { ...FULL_SECTION, container: CONTAINER.New } },
  { label: 'old · все слоты', props: { ...FULL_SECTION, container: CONTAINER.Old } },
];

const COMPOSITION_ROWS: Row[] = [
  ...CONTAINER_ROWS,
  { label: 'Без заголовочного блока', props: { ...FULL_SECTION, title: undefined, description: undefined } },
  { label: 'Без вкладок', props: { ...FULL_SECTION, tabBarItems: undefined } },
  { label: 'Без фильтров', props: { ...FULL_SECTION, filterItems: undefined } },
  { label: 'Без футера', props: { ...FULL_SECTION, pagination: undefined, moreButton: undefined } },
  {
    label: 'Без локальной подложки',
    props: { ...FULL_SECTION, containerBackground: TRANSPARENT_CONTAINER },
  },
  { label: 'Только контент', props: { background: OUTER_BACKGROUND, containerBackground: TRANSPARENT_CONTAINER } },
];

const LOCAL_BACKGROUNDS: Row[] = [
  {
    label: 'bg / neutralBackground1Level',
    props: {
      ...FULL_SECTION,
      containerBackground: {
        type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg,
        fill: SECTION_BACKGROUND_FILL.NeutralBackground1Level,
      },
    },
  },
  {
    label: 'image',
    props: {
      ...FULL_SECTION,
      containerBackground: { type: SECTION_CONTAINER_BACKGROUND_TYPE.Image, src: SAMPLE_IMAGE },
    },
  },
  {
    label: 'accent',
    props: { ...FULL_SECTION, containerBackground: { type: SECTION_CONTAINER_BACKGROUND_TYPE.Accent } },
  },
];

const TITLE_ROWS: Row[] = Object.values(SECTION_TITLE_TYPE).map(titleType => ({
  label: titleType,
  props: { ...HEADING, titleType },
}));

const SLOT_ROWS: Row[] = [
  { label: 'Вкладки', props: { ...HEADING, tabBarItems: TABS } },
  {
    label: 'Вкладки в тёмном контейнере',
    props: { ...HEADING, tabBarItems: TABS, containerBackground: DARK_CONTAINER },
  },
  { label: 'Три фильтра', props: { ...HEADING, filterItems: FILTERS } },
  { label: 'Пагинация и кнопка', props: { ...HEADING, ...FOOTER } },
  { label: 'Контент и кнопка-ссылка', props: { moreButton: { label: 'Все сервисы', href: '#' } } },
  { label: 'old · заголовок и вкладки', props: { ...HEADING, container: CONTAINER.Old, tabBarItems: TABS } },
];

const WIDE_CONTENT = { ...HEADING, tabBarItems: TABS };
const WIDE_CONTAINERS: Row[] = [
  { label: 'new', props: WIDE_CONTENT },
  { label: 'old', props: { ...WIDE_CONTENT, container: CONTAINER.Old } },
  { label: 'new / containerBackground.theme dark', props: { ...WIDE_CONTENT, containerBackground: DARK_CONTAINER } },
];
const WIDE_BACKGROUNDS: Row[] = [
  { label: 'background.fill=blueBackground', props: { ...WIDE_CONTENT, background: OUTER_BACKGROUND } },
  {
    label: 'background.fill=blueBackground, containerBackground.theme dark',
    props: { ...WIDE_CONTENT, background: OUTER_BACKGROUND, containerBackground: DARK_CONTAINER },
  },
  ...LOCAL_BACKGROUNDS.map(({ label, props: { containerBackground } }) => ({
    label: `containerBackground=${label}`,
    props: { ...WIDE_CONTENT, containerBackground },
  })),
];

function SectionCell({ layoutType, width, props }: Column & Pick<Row, 'props'>) {
  const cellId = useId();
  const filters = props.filterItems?.map(item => ({ ...item, id: `${cellId}-${item.id}` }));

  return (
    <LayoutScope layoutType={layoutType}>
      <div className={styles.cell} data-width={width}>
        <SectionBasic container={CONTAINER.New} {...props} filterItems={filters}>
          <ContentPlaceholder />
        </SectionBasic>
      </div>
    </LayoutScope>
  );
}

function renderTable(title: string, rows: Row[], columns = BASE_COLUMNS) {
  return (
    <StoryTable
      className={styles.matrixTable}
      cellAlign='start'
      sectionTitle={title}
      firstColumnHeader='Вариант'
      columnHeaders={columns.map(({ layoutType, width }) => `${layoutType} · ${width} px`)}
      rows={rows.map(({ label, props }) => ({
        variantLabel: label,
        cells: columns.map(column => <SectionCell key={column.width} {...column} props={props} />),
      }))}
    />
  );
}

export const VisualMatrix: Story = {
  tags: ['test', 'dev', 'no-a11y'],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className={styles.matrix}>
      {renderTable('Контейнеры и состав секции', COMPOSITION_ROWS)}
      {renderTable('Контейнеры на границах диапазонов', CONTAINER_ROWS, [
        { layoutType: LAYOUT_TYPE.Desktop, width: 1024 },
        { layoutType: LAYOUT_TYPE.Tablet, width: 1023 },
        { layoutType: LAYOUT_TYPE.Mobile, width: 767 },
      ])}
      {renderTable('Контейнеры на широком экране', CONTAINER_ROWS, [{ layoutType: LAYOUT_TYPE.Desktop, width: 1920 }])}
      {renderTable('Контейнеры на максимальной ширине', CONTAINER_ROWS, [
        { layoutType: LAYOUT_TYPE.Desktop, width: 2560 },
      ])}
      {renderTable('Локальная подложка', LOCAL_BACKGROUNDS)}
      {renderTable('Заголовок с описанием', TITLE_ROWS)}
      {renderTable('Элементы внутри секции', SLOT_ROWS)}
      {renderTable('Контейнер и тема на внешнем фоне', WIDE_CONTAINERS, WIDE_COLUMN)}
      {renderTable('Внешний фон и локальная подложка', WIDE_BACKGROUNDS, WIDE_COLUMN)}
    </div>
  ),
};
