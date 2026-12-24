import { Accordion, TEST_IDS as ACCORDION_TEST_IDS } from '@ds/accordion';
import { ChevronDownSVG, ChevronUpSVG } from '@ds/icons/interface/system';
import { RichText } from '@ds/site-rich-text';
import { useToggleGroup } from '@ds/toggles';
import { Typography } from '@ds/typography';
import { useId } from 'react';

import { TEST_IDS } from '../../../../constants';
import { SectionAccordionItem } from '../../SectionAccordion';
import styles from './styles.module.scss';

export function AccordionItem({ item, index }: { item: SectionAccordionItem; index: number }) {
  const id = `accordion-item-${item.title}-${index}`;
  const answerId = useId();
  const { isChecked: expanded } = useToggleGroup({ value: id });
  const Chevron = expanded ? ChevronUpSVG : ChevronDownSVG;

  return (
    <div onClickCapture={item.onClick}>
      <Accordion.CollapseBlockPrimary
        id={id}
        keepMounted
        showChevron={false}
        afterTitle={
          <Typography
            as='h3'
            data-test-id={TEST_IDS.sectionAccordionItemTitleTypography}
            variant='title'
            size='l'
            className={styles.itemTitle}
          >
            <button
              type='button'
              className={styles.trigger}
              aria-expanded={expanded}
              aria-controls={answerId}
              data-test-id={ACCORDION_TEST_IDS.chevron}
            >
              <span>{item.title}</span>
              <Chevron size={24} aria-hidden='true' />
            </button>
          </Typography>
        }
        data-test-id={`${TEST_IDS.item}-${index}`}
      >
        <div id={answerId} {...(!expanded && { inert: 'inert' })}>
          {typeof item.description === 'string' ? (
            <RichText data-test-id={TEST_IDS.sectionAccordionRichText} content={item.description} />
          ) : (
            item.description
          )}
        </div>
      </Accordion.CollapseBlockPrimary>
    </div>
  );
}
