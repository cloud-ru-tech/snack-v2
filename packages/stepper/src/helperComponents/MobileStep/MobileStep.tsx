import { CheckSVG, CrossSVG } from '@ds/icons/interface/system';
import { Sun } from '@ds/loader';
import { DataTestIdProps } from '@ds/utils';
import { ReactNode } from 'react';

import { STEP_STATE, TEST_IDS } from '../../constants';
import { StepState, StepViewData } from '../../types';
import { getTestIdBuilder } from '../../utils';
import styles from './styles.module.scss';

export type MobileStepProps = DataTestIdProps & {
  /** Данные шага для отображения */
  step: StepViewData;
};

const getStepTestId = getTestIdBuilder('_element-step');

function getContent(state: StepState): ReactNode {
  switch (state) {
    case STEP_STATE.Completed:
      return <CheckSVG size={24} />;
    case STEP_STATE.Rejected:
      return <CrossSVG size={24} />;
    case STEP_STATE.Loading:
      return <Sun data-test-id={TEST_IDS.mobileStepSun} size='s' />;
    default:
      return null;
  }
}

export function MobileStep({ step, 'data-test-id': testId }: MobileStepProps) {
  return (
    <button
      type='button'
      className={styles.step}
      onClick={step.onClick}
      disabled={!step.onClick}
      data-test-id={getStepTestId(testId)}
      data-state={step.state}
    >
      <div className={styles.track} />
      <div className={styles.status}>{getContent(step.state)}</div>
    </button>
  );
}
