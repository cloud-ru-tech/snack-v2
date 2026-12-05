import { TruncateString } from '@ds/truncate-string';
import { Typography } from '@ds/typography';
import cn from 'classnames';

import { TEST_IDS } from '../../constants';
import { StepperContext } from '../../context';
import { useStepperController } from '../../hooks/useStepperController';
import { StepperApi, StepperProps } from '../../types';
import { MobileStep } from '../MobileStep';
import styles from './styles.module.scss';

export function MobileStepper({
  children,
  steps,
  className,
  onChangeCurrentStep,
  onCompleteChange,
  defaultCurrentStepIndex = 0,
  validator,
  allowFreeNavigation = false,
  'data-test-id': testId,
}: StepperProps) {
  const { stepsView, currentStepIndex, isCompleted, stepCount, goNext, goPrev, resetValidation, setValidator } =
    useStepperController({
      steps,
      defaultCurrentStepIndex,
      validator,
      onChangeCurrentStep,
      onCompleteChange,
      allowFreeNavigation,
    });

  const currentStep = stepsView[currentStepIndex];

  const stepper = (
    <div className={cn(styles.stepper, className)} data-test-id={testId}>
      <div className={styles.steps} style={{ gridTemplateColumns: `repeat(${stepsView.length}, 1fr)` }}>
        {stepsView.map((step, index) => (
          <MobileStep key={step.title + index} step={step} data-test-id={testId} />
        ))}
      </div>

      {currentStep && (
        <div className={styles.content}>
          <Typography
            data-test-id={TEST_IDS.mobileStepperTitleTypography}
            variant='body'
            size='m'
            as='div'
            className={styles.title}
          >
            <TruncateString text={currentStep.title} data-test-id={TEST_IDS.title(testId ?? TEST_IDS.root)} />
          </Typography>

          {currentStep.description && (
            <Typography
              data-test-id={TEST_IDS.mobileStepperDescriptionTypography}
              variant='body'
              size='s'
              as='div'
              className={styles.description}
            >
              <TruncateString
                text={currentStep.description}
                maxLines={2}
                data-test-id={TEST_IDS.description(testId ?? TEST_IDS.root)}
              />
            </Typography>
          )}
        </div>
      )}
    </div>
  );

  const stepperApi: StepperApi = {
    goNext,
    goPrev,
    currentStepIndex,
    isCompleted,
    resetValidation,
    stepCount,
    stepper,
    setValidator,
  };

  return <StepperContext.Provider value={stepperApi}>{children(stepperApi)}</StepperContext.Provider>;
}

MobileStepper.displayName = 'MobileStepper';
