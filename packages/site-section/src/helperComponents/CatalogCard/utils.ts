import { CardFeatureTag } from '@ds/site-card-feature';

import { CategoryElementTag } from '../../components';
import { CATALOG_TEST_IDS } from '../../constants';

export function getCatalogCardTags(tags?: CategoryElementTag[]): CardFeatureTag[] | undefined {
  return tags
    ?.filter(tag => !tag.hideInCatalog && (tag.text || tag.label))
    .map(tag => ({
      'data-test-id': tag['data-test-id'],
      label: tag.text ?? tag.label ?? '',
      appearance: tag.appearance ?? 'primary',
      className: tag.className,
      tooltip: tag.tip
        ? { tip: tag.tip, 'data-test-id': tag['data-test-id'] && CATALOG_TEST_IDS.tagTooltip(tag['data-test-id']) }
        : undefined,
    }));
}
