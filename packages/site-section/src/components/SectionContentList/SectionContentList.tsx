import { useAdaptiveLayout } from '@ds/adaptive';
import { RichText } from '@ds/site-rich-text';
import { SECTION_TITLE_TAG, SectionTitleTag } from '@ds/site-section-title';
import { extractSupportProps } from '@ds/utils';

import { MEDIA_POSITION, TEST_IDS } from '../../constants';
import { CONTENT_TYPE, MediaContent, SectionContentLayout } from '../../helperComponents';
import { SectionContentListItem } from '../../types';
import { SectionBasic } from '../SectionBasic';
import { SectionContentBaseProps, SectionContentMediaProps } from '../shared';
import styles from './styles.module.scss';

export type SectionContentListProps = SectionContentBaseProps &
  SectionContentMediaProps & {
    /** Пункты списка рядом с медиа. */
    items: SectionContentListItem[];
    /** Тег заголовков пунктов списка. По умолчанию `h3`. */
    itemTitleTag?: SectionTitleTag;
  };

/**
 * Список пунктов рядом с изображением или видео.
 */
export function SectionContentList({
  container,
  background,
  containerBackground,
  id,
  className,
  items,
  itemTitleTag: ItemTitleTag = SECTION_TITLE_TAG.H3,
  media,
  onPlay,
  onError,
  mediaPosition = MEDIA_POSITION.Left,
  ...rest
}: SectionContentListProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <SectionBasic
      id={id}
      container={container}
      background={background}
      containerBackground={containerBackground}
      className={className}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.sectionContentList}
    >
      <SectionContentLayout
        type={CONTENT_TYPE.List}
        mediaPosition={mediaPosition}
        media={<MediaContent media={media} onPlay={onPlay} onError={onError} />}
      >
        {items.length > 0 && (
          // role: без маркеров (`list-style: none`) Safari и VoiceOver не объявляют `<ul>` списком.
          // eslint-disable-next-line jsx-a11y/no-redundant-roles
          <ul role='list' className={styles.list} data-layout-type={layoutType}>
            {items.map((item, index) => (
              <li
                key={item['data-test-id'] ?? index}
                className={styles.item}
                data-test-id={item['data-test-id'] ?? TEST_IDS.listItem}
              >
                <ItemTitleTag className={styles.itemTitle} data-test-id={TEST_IDS.listItemTitle}>
                  {item.title}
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
        )}
      </SectionContentLayout>
    </SectionBasic>
  );
}
