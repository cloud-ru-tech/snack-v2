import { Tag } from '@ds/tag';
import cn from 'classnames';

import { CardFeatureTag } from '../../types';
import styles from './styles.module.scss';

type FeatureTagsProps = {
  /** Теги карточки. Отображаются первые два элемента с непустой подписью. */
  tags?: CardFeatureTag[];
  /** Размещает теги под описанием. Используется для карточки без фона. */
  inline?: boolean;
  /** Использует декоративные цвета для тегов продуктовой карточки. */
  decorative?: boolean;
};

export function FeatureTags({ tags = [], inline, decorative }: FeatureTagsProps) {
  const visibleTags = tags.filter(tag => tag.label).slice(0, 2);

  if (visibleTags.length === 0) {
    return null;
  }

  return (
    <div className={styles.tags} data-inline={inline || undefined}>
      {visibleTags.map((tag, index) => (
        <Tag
          key={`${tag.label}-${index}`}
          {...tag}
          className={cn(tag.className, decorative && styles.decorative)}
          size='s'
        />
      ))}
    </div>
  );
}
