import { CardFeatureTag } from '@ds/site-card-feature';

import { CategoryElementTag } from '../../components';

export function getCatalogCardTags(tags?: CategoryElementTag[]): CardFeatureTag[] | undefined {
  return tags
    ?.filter(tag => !tag.hideInCatalog && (tag.text || tag.label))
    .map(tag => ({
      label: tag.text ?? tag.label ?? '',
      appearance: tag.appearance ?? 'primary',
      className: tag.className,
      tooltip: tag.tip ? { tip: tag.tip } : undefined,
    }));
}
