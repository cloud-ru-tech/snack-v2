import { LAYOUT_TYPE, withLayoutType } from '@ds/adaptive';
import { Actions, ActionsProps } from '@ds/uikit-product-actions';

import { TEST_IDS } from '../../constants';

function DesktopActionsBase(props: Pick<ActionsProps, 'items' | 'className'>) {
  return <Actions data-test-id={TEST_IDS.desktopActions} {...props} collapse={false} />;
}

export const DesktopActions = withLayoutType(DesktopActionsBase, LAYOUT_TYPE.Desktop);
