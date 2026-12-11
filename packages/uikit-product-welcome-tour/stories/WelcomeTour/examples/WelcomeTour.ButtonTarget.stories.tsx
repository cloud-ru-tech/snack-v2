import { APPEARANCE, Button, VIEW } from '@ds/button';
import { TOUR_PLACEMENT, TourStep, WelcomeTour } from '@ds/uikit-product-welcome-tour';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import { DemoActions, DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { TEST_IDS } from '../testIds';

const STEPS: TourStep[] = [
  {
    target: `[data-test-id='${TEST_IDS.targetButton}']`,
    placement: TOUR_PLACEMENT.Top,
    title: 'Добавление товара',
    content: 'Нажмите «В корзину» и проверьте, изменилось ли количество товаров на кнопке.',
  },
];

function ButtonTargetRender() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [blockTargetInteraction, setBlockTargetInteraction] = useState(true);

  const startTour = (block: boolean) => {
    setBlockTargetInteraction(block);
    setOpen(true);
  };
  const handleAdd = () => setCount(value => value + 1);

  return (
    <DemoPage>
      <DemoPanel width='wide'>
        <DemoTitle>Подсветка кнопки</DemoTitle>
        <DemoHint>
          По умолчанию тур блокирует нажатия на подсвеченную кнопку. Если отключить <code>blockTargetInteraction</code>,
          товар можно добавить в корзину во время тура.
        </DemoHint>
        <DemoActions align='center'>
          <Button data-test-id={TEST_IDS.targetButton} label={`В корзину (${count})`} onClick={handleAdd} />
        </DemoActions>
        <DemoActions align='center'>
          <Button
            appearance={APPEARANCE.Neutral}
            data-test-id={TEST_IDS.triggerOpen}
            label='Запустить с блокировкой'
            view={VIEW.Outline}
            onClick={() => startTour(true)}
          />
          <Button
            appearance={APPEARANCE.Neutral}
            data-test-id={TEST_IDS.triggerOpenInteractive}
            label='Запустить без блокировки'
            view={VIEW.Outline}
            onClick={() => startTour(false)}
          />
        </DemoActions>
      </DemoPanel>
      <WelcomeTour blockTargetInteraction={blockTargetInteraction} open={open} steps={STEPS} onOpenChange={setOpen} />
    </DemoPage>
  );
}

const meta: Meta<typeof WelcomeTour> = {
  title: 'Components/WelcomeTour/Examples/ButtonTarget',
  component: WelcomeTour,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;

export const ButtonTarget: StoryObj<typeof WelcomeTour> = {
  tags: ['dev', 'test'],
  render: () => <ButtonTargetRender />,
};
