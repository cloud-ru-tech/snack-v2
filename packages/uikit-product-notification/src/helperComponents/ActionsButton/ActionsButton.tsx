import { Button } from '@ds/button';
import { Droplist, DroplistProps } from '@ds/list';
import { Tag } from '@ds/tag';
import cn from 'classnames';
import { Dispatch, ReactElement, SetStateAction } from 'react';

import { TEST_IDS } from '../../constants';
import { Action } from '../../types';
import { stopPropagationClick } from '../../utils';
import styles from './styles.module.scss';

export type ActionsButtonTestIds = {
  wrapper: string;
  droplist: string;
  droplistTrigger: string;
  droplistAction: string;
};

export type ActionsButtonProps = {
  actions: Action[];
  open: boolean;
  setDroplistOpen: Dispatch<SetStateAction<boolean>>;
  icon: ReactElement;
  /** Доступное имя кнопки-триггера (icon-only кнопка иначе безымянна для скринридера). */
  triggerAriaLabel: string;
  testIds: ActionsButtonTestIds;
  className?: string;
} & Pick<DroplistProps, 'itemRender' | 'groupItemRender'>;

export function ActionsButton({
  actions,
  open,
  setDroplistOpen,
  icon,
  triggerAriaLabel,
  testIds,
  className,
  itemRender,
  groupItemRender,
}: ActionsButtonProps) {
  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div className={cn(styles.inlineFlex, className)} data-test-id={testIds.wrapper} onClick={stopPropagationClick}>
      <Droplist
        size='m'
        trigger='clickAndFocusVisible'
        open={open}
        onOpenChange={setDroplistOpen}
        placement='bottom-end'
        scroll
        data-test-id={testIds.droplist}
        items={actions.map(
          ({ onClick, disabled, content, 'data-test-id': actionId, tagLabel, icon: itemIcon }, index) => ({
            onClick: e => {
              setDroplistOpen(false);
              onClick?.(e);
            },
            disabled,
            content,
            beforeContent: itemIcon,
            afterContent: tagLabel ? <Tag data-test-id={TEST_IDS.actionTag(actionId)} label={tagLabel} /> : undefined,
            'data-test-id': actionId ?? `${testIds.droplistAction}-${index}`,
          }),
        )}
        triggerClassName={styles.inlineFlex}
        itemRender={itemRender}
        groupItemRender={groupItemRender}
      >
        <Button
          view='function'
          appearance='neutral'
          size='m'
          icon={icon}
          aria-label={triggerAriaLabel}
          data-test-id={testIds.droplistTrigger}
        />
      </Droplist>
    </div>
  );
}
