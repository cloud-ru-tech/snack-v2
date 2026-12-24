import { Accordion, AccordionProps, SELECTION_MODE } from '@ds/accordion';
import { WithSupportProps } from '@ds/utils';
import { ReactNode } from 'react';

import { CONTAINER } from '../../constants';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { AccordionItem } from './helperComponents/AccordionItem';
import styles from './styles.module.scss';

export type SectionAccordionItem = {
  title: string;
  description: ReactNode;
  onClick?(): void;
};

type SectionAccordionBase = {
  /** Ширина и отступы секции. По умолчанию `new`. */
  container?: SectionBasicProps['container'];
  /** HTML-атрибут `id` секции — якорь для навигации по странице. */
  id?: string;
  /** Заголовок секции. */
  title: string;
  /** Описание секции. */
  description?: string;
  /** Расположение описания относительно заголовка. */
  titleType?: SectionBasicProps['titleType'];
  /** CSS-класс корня. */
  className?: string;
  /** Пункты аккордеона. */
  items: SectionAccordionItem[];
};

export type SectionAccordionProps = WithSupportProps<
  SectionAccordionBase &
    (
      | {
          selectionMode?: typeof SELECTION_MODE.Multiple;
          expandedDefault?: string[];
          onExpandedChange?(value: string[] | undefined): void;
        }
      | {
          selectionMode: typeof SELECTION_MODE.Single;
          expandedDefault?: string;
          onExpandedChange?(value: string | undefined): void;
        }
    )
>;

export function SectionAccordion({
  container = CONTAINER.New,
  id,
  title,
  titleType,
  description,
  className,
  items,
  selectionMode = SELECTION_MODE.Multiple,
  expandedDefault,
  onExpandedChange,
  ...rest
}: SectionAccordionProps) {
  const accordionProps = {
    selectionMode,
    expandedDefault,
    onExpandedChange,
  } as AccordionProps;

  return (
    <SectionBasic
      id={id}
      title={title}
      titleType={titleType}
      description={description}
      className={className}
      container={container}
      {...rest}
    >
      <div className={styles.list}>
        <Accordion {...accordionProps}>
          {items.map((item, index) => (
            <AccordionItem key={index} item={item} index={index} />
          ))}
        </Accordion>
      </div>
    </SectionBasic>
  );
}
