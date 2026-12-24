import { RichText } from '@ds/site-rich-text';
import { SECTION_TITLE_TAG, SECTION_TITLE_TYPE, SectionTitle } from '@ds/site-section-title';
import { DataTestIdProps } from '@ds/utils';

import { TEST_IDS } from '../../../../constants';
import styles from '../../styles.module.scss';
import { SectionContentTabCaption } from '../../types';

type TabCaptionProps = SectionContentTabCaption &
  DataTestIdProps & {
    id: string;
  };

export function TabCaption({ id, title, descriptions = [], link, 'data-test-id': testId }: TabCaptionProps) {
  const [description, ...additionalDescriptions] = descriptions;

  return (
    <div id={id} className={styles.caption} aria-live='polite' aria-atomic='true'>
      {title ? (
        <SectionTitle
          titleTag={SECTION_TITLE_TAG.H3}
          type={SECTION_TITLE_TYPE.Small}
          title={title}
          description={description}
          data-test-id={TEST_IDS.contentTabSubtitle(testId)}
        />
      ) : (
        description && <RichText content={description} data-test-id={TEST_IDS.contentTabSubtitle(testId)} />
      )}
      {additionalDescriptions.map((text, index) => (
        <RichText key={index} content={text} data-test-id={TEST_IDS.contentTabDescription(testId)} />
      ))}
      {link && (
        <RichText content={<a href={link.href}>{link.label}</a>} data-test-id={TEST_IDS.contentTabLink(testId)} />
      )}
    </div>
  );
}
