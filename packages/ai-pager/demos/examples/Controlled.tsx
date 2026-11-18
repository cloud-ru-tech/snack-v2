import { AiPager } from '@ds/ai-pager';
import { useState } from 'react';

type ControlledProps = {
  /** Количество сущностей, например длина массива вопросов. */
  itemsCount?: number;
};

export function Controlled({ itemsCount = 15 }: ControlledProps) {
  const [currentItem, setCurrentItem] = useState(3);

  return (
    <AiPager
      currentItem={currentItem}
      itemsCount={itemsCount}
      separator='из'
      onChange={setCurrentItem}
      previousAction={{ tooltip: 'Текст' }}
      nextAction={{ tooltip: 'Текст' }}
    />
  );
}
