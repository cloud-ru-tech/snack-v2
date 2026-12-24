import { useAdaptiveLayout } from '@ds/adaptive';
import { RichText } from '@ds/site-rich-text';
import { SECTION_TITLE_TAG, SectionTitleTag } from '@ds/site-section-title';

import { MEDIA_POSITION, TEST_IDS } from '../../constants';
import { CONTENT_TYPE, MediaContent, SectionContentLayout } from '../../helperComponents';
import { SectionContentListItem } from '../../types';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { SectionContentBaseProps, SectionContentMediaProps } from '../shared';
import styles from './styles.module.scss';

export type SectionContentListProps = SectionContentBaseProps &
  Partial<SectionContentMediaProps> &
  Pick<SectionBasicProps, 'title' | 'description' | 'titleTag' | 'titleType'> & {
    /** Пункты списка. */
    items: SectionContentListItem[];
    /** Тег заголовков пунктов списка. По умолчанию `h3`. */
    itemTitleTag?: SectionTitleTag;
  };

/** Список пунктов с необязательной иллюстрацией или видео. */
export function SectionContentList({
  items,
  itemTitleTag: ItemTitleTag = SECTION_TITLE_TAG.H3,
  media,
  onPlay,
  onError,
  mediaPosition = MEDIA_POSITION.Left,
  ...sectionProps
}: SectionContentListProps) {
  const { layoutType } = useAdaptiveLayout();

  const list = items.length > 0 && (
    // role: без маркеров (`list-style: none`) Safari и VoiceOver не объявляют `<ul>` списком.
    // eslint-disable-next-line jsx-a11y/no-redundant-roles
    <ul role='list' className={styles.list} data-layout-type={layoutType} data-with-media={media ? true : undefined}>
      {items.map((item, index) => (
        <li
          key={item['data-test-id'] ?? index}
          className={styles.item}
          data-test-id={item['data-test-id'] ?? TEST_IDS.listItem}
        >
          <ItemTitleTag className={styles.itemTitle} data-test-id={TEST_IDS.listItemTitle}>
            {item.titleLink ? (
              <a {...item.titleLink} className={styles.titleLink}>
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </ItemTitleTag>
          {item.description && (
            <RichText
              data-test-id={TEST_IDS.listItemDescription(item['data-test-id'])}
              content={item.description}
              className={styles.itemDescription}
            />
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <SectionBasic {...sectionProps} data-test-id={sectionProps['data-test-id'] ?? TEST_IDS.sectionContentList}>
      {media ? (
        <SectionContentLayout
          type={CONTENT_TYPE.List}
          mediaPosition={mediaPosition}
          media={<MediaContent media={media} onPlay={onPlay} onError={onError} />}
        >
          {list}
        </SectionContentLayout>
      ) : (
        list
      )}
    </SectionBasic>
  );
}
