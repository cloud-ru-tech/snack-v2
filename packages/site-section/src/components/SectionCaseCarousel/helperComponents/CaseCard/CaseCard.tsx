import { useAdaptiveLayout } from '@ds/adaptive';
import { Card } from '@ds/card';
import { extractSupportProps } from '@ds/utils';
import DOMPurify from 'isomorphic-dompurify';
import { useMemo } from 'react';

import { getNestedHeadingTag } from '../../../../utils';
import { CASE_CAROUSEL_TEST_IDS as TEST_IDS } from '../../constants';
import styles from '../../styles.module.scss';
import { SectionCaseCarouselItem } from '../../types';
import { CaseLogo } from '../CaseLogo';

type CaseCardProps = {
  item: SectionCaseCarouselItem;
  titleTag: Parameters<typeof getNestedHeadingTag>[0];
};

// Карточка сама служит ссылкой. В заголовке из CMS разрешено только выделение результата.
const TITLE_CONFIG = {
  ALLOWED_TAGS: ['mark'],
  ALLOWED_ATTR: [],
  ALLOW_ARIA_ATTR: false,
  ALLOW_DATA_ATTR: false,
};

export function CaseCard({ item, titleTag: TitleTag }: CaseCardProps) {
  const { layoutType } = useAdaptiveLayout();
  const { logo, title, categories, href, target, onClick, ...rest } = item;
  const industries = categories?.filter(Boolean).join(' · ');
  const safeTitle = useMemo(() => DOMPurify.sanitize(title, TITLE_CONFIG), [title]);

  return (
    <Card
      as='a'
      radius='l'
      className={styles.card}
      href={href}
      target={target}
      onClick={onClick}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.card}
    >
      <div className={styles.content} data-layout-type={layoutType}>
        <CaseLogo key={logo.src} src={logo.src} alt={logo.alt} />
        <div className={styles.text}>
          {industries && <span className={styles.categories}>{industries}</span>}
          <TitleTag
            className={styles.title}
            data-test-id={TEST_IDS.title}
            dangerouslySetInnerHTML={{ __html: safeTitle }}
          />
        </div>
      </div>
    </Card>
  );
}
