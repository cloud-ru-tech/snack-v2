import { Tag } from '@ds/tag';

import { CardFeatureTag } from '../../types';
import styles from './styles.module.scss';

type FeatureTagsProps = {
  /** Теги карточки. Отображаются первые два элемента с непустой подписью. */
  tags?: CardFeatureTag[];
  /** Размещает теги под описанием. Используется для карточки без фона. */
  inline?: boolean;
};

export function FeatureTags({ tags = [], inline }: FeatureTagsProps) {
  const visibleTags = tags.filter(tag => tag.label).slice(0, 2);

  if (visibleTags.length === 0) {
    return null;
  }

  return (
    <span className={styles.tags} data-inline={inline || undefined}>
      {visibleTags.map((tag, index) => (
        <Tag key={`${tag.label}-${index}`} {...tag} size='s' />
      ))}
    </span>
  );
}
