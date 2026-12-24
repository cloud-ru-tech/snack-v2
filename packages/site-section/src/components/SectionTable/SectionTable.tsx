import { useAdaptiveLayout } from '@ds/adaptive';
import { RichText } from '@ds/site-rich-text';
import { SECTION_TITLE_TYPE } from '@ds/site-section-title';
import { ColumnDefinition, Table, TABLE_ROW_COLOR, TableProps, TableRowColor, VIEW } from '@ds/table';
import { WithSupportProps } from '@ds/utils';

import { TEST_IDS } from '../../constants';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import styles from './styles.module.scss';

export type SectionTableProps<TData extends object> = WithSupportProps<
  Omit<SectionBasicProps, 'children'> &
    Pick<TableProps<TData>, 'suppressHeader' | 'rowAutoHeight'> & {
      /** Секция отображает все переданные строки. */
      data: TData[];
      /** Колонки таблицы с заголовками и ячейками. */
      columnDefinitions: ColumnDefinition<TData>[];
      /** Стабильный идентификатор строки. */
      getRowId?(row: TData): string;
      /** Подпись под таблицей. */
      caption?: string;
      /** Фон шапки. */
      headerRowBackgroundColor?: TableRowColor;
    }
>;

export function SectionTable<TData extends object>({
  data,
  columnDefinitions,
  getRowId,
  caption,
  suppressHeader,
  rowAutoHeight,
  headerRowBackgroundColor = TABLE_ROW_COLOR.Neutral,
  className,
  titleType = SECTION_TITLE_TYPE.DescriptionUnderTitle,
  ...sectionProps
}: SectionTableProps<TData>) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <SectionBasic className={className} titleType={titleType} {...sectionProps}>
      <div className={styles.table}>
        <Table
          data={data}
          columnDefinitions={columnDefinitions}
          getRowId={getRowId}
          headerRowBackgroundColor={headerRowBackgroundColor}
          view={VIEW.Table}
          layoutPresets={{ mobile: { stickyControls: { enabled: false } } }}
          suppressHeader={suppressHeader}
          rowAutoHeight={rowAutoHeight}
          suppressToolbar
          manualPagination
          suppressPagination
          outline
          data-test-id={TEST_IDS.table}
        />
        {caption && (
          <RichText
            className={styles.caption}
            content={caption}
            data-layout-type={layoutType}
            data-test-id={TEST_IDS.caption}
          />
        )}
      </div>
    </SectionBasic>
  );
}
