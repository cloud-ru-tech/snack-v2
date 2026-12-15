import { useAdaptiveLayout } from '@ds/adaptive';
import { Card } from '@ds/card';
import { SiteImage } from '@ds/site-media';
import { SectionTitleTag } from '@ds/site-section-title';
import { Tag } from '@ds/tag';

import { PERSONAL_MANAGER_TEST_IDS } from '../../../../constants';
import { getNestedHeadingTag } from '../../../../utils';
import type { SectionPersonalManagerInfo } from '../../types';
import { PersonalManagerPattern } from './PersonalManagerPattern';
import styles from './styles.module.scss';

export type PersonalManagerCardProps = SectionPersonalManagerInfo & {
  /** HTML-тег заголовка менеджера. При наличии заголовка секции используется следующий уровень. */
  titleTag: SectionTitleTag | ReturnType<typeof getNestedHeadingTag>;
};

export function PersonalManagerCard({ title, description, tags, image, titleTag: TitleTag }: PersonalManagerCardProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <Card
      radius='s'
      interactive={false}
      className={styles.card}
      data-layout-type={layoutType}
      data-test-id={PERSONAL_MANAGER_TEST_IDS.manager}
    >
      <div className={styles.body} data-layout-type={layoutType}>
        {image && (
          <div className={styles.pattern} data-layout-type={layoutType} aria-hidden>
            <PersonalManagerPattern />
          </div>
        )}
        <div className={styles.content} data-layout-type={layoutType} data-with-image={Boolean(image) || undefined}>
          <div className={styles.text} data-layout-type={layoutType}>
            <TitleTag
              className={styles.title}
              data-layout-type={layoutType}
              data-test-id={PERSONAL_MANAGER_TEST_IDS.managerTitle}
            >
              {title}
            </TitleTag>
            {description && (
              <p className={styles.description} data-layout-type={layoutType}>
                {description}
              </p>
            )}
          </div>
          {tags && tags.length > 0 && (
            <div className={styles.tags} data-layout-type={layoutType} data-test-id={PERSONAL_MANAGER_TEST_IDS.tags}>
              {tags.map((label, index) => (
                <Tag
                  data-test-id={PERSONAL_MANAGER_TEST_IDS.tag}
                  key={`${index}-${label}`}
                  label={label}
                  size='m'
                  appearance='neutral'
                />
              ))}
            </div>
          )}
        </div>
        {image && (
          <SiteImage
            {...image}
            className={styles.image}
            data-layout-type={layoutType}
            data-test-id={PERSONAL_MANAGER_TEST_IDS.image}
          />
        )}
      </div>
    </Card>
  );
}
