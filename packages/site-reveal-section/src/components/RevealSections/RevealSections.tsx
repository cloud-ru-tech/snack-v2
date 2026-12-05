'use client';

import { Children, Fragment, isValidElement } from 'react';

import { TEST_IDS } from '../../constants/testIds';
import { RevealSectionsProps } from '../../types';
import { RevealSection } from '../RevealSection';

export function RevealSections({ children, skipFirst = true, shouldSkip, ...revealProps }: RevealSectionsProps) {
  return (
    <>
      {Children.toArray(children).map((child, index) => {
        const key = isValidElement(child) ? child.key : index;

        if ((skipFirst && index === 0) || shouldSkip?.(child, index)) {
          return <Fragment key={key}>{child}</Fragment>;
        }

        return (
          <RevealSection data-test-id={TEST_IDS.revealSectionsRevealSection} key={key} {...revealProps}>
            {child}
          </RevealSection>
        );
      })}
    </>
  );
}
