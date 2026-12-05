import { APPEARANCE, Button, VIEW } from '@ds/button';
import { HorizontalMenuCloseSVG, HorizontalMenuOpenSVG } from '@ds/icons/interface/product';
import { Tree, TreeNodeId, TreeNodeProps } from '@ds/tree';
import { SIZE, Typography, VARIANT } from '@ds/typography';
import { ReactNode, useMemo, useState } from 'react';

import { TEST_IDS } from '../../../../constants';
import { pageLayoutLocale } from '../../../../locale';
import styles from './styles.module.scss';
import { getExpandedNodes } from './utils';

type MenuProps = {
  menuTitle?: string;
  menuItems: TreeNodeProps[];
  subtitle?: ReactNode;
  enableShrinkMenuButton?: boolean;
  withDefaultOpenedMenuList?: boolean;
  selected?: TreeNodeId;
  onSelect?(selectedKey: TreeNodeId | undefined, node: TreeNodeProps): void;
};

export function Menu({
  menuTitle,
  menuItems,
  subtitle,
  enableShrinkMenuButton = true,
  withDefaultOpenedMenuList,
  selected,
  onSelect,
}: MenuProps) {
  const { t } = pageLayoutLocale.useTranslations();
  const allExpandedNodes = useMemo(() => getExpandedNodes(menuItems), [menuItems]);

  const [expandedNodes, setExpandedNodes] = useState<string[]>(withDefaultOpenedMenuList ? allExpandedNodes : []);

  const isExpanded = expandedNodes.length > 0;

  const handleExpandAll = () => setExpandedNodes(getExpandedNodes(menuItems));
  const handleCollapseAll = () => setExpandedNodes([]);

  const showSubheader = Boolean(menuTitle || enableShrinkMenuButton);

  return (
    <div className={styles.sidebar}>
      {showSubheader && (
        <div className={styles.subheader}>
          <Typography data-test-id={TEST_IDS.menuTypography} variant={VARIANT.title} size={SIZE.m}>
            {menuTitle}
          </Typography>
          {enableShrinkMenuButton && (
            <Button
              data-test-id={TEST_IDS.menuButton}
              view={VIEW.Function}
              appearance={APPEARANCE.Neutral}
              size='s'
              label={isExpanded ? t('TreeNavigation.collapseAll') : t('TreeNavigation.expandAll')}
              icon={isExpanded ? <HorizontalMenuCloseSVG /> : <HorizontalMenuOpenSVG />}
              onClick={isExpanded ? handleCollapseAll : handleExpandAll}
            />
          )}
        </div>
      )}

      {subtitle}

      <Tree
        data-test-id={TEST_IDS.menuTree}
        data={menuItems}
        selectionMode='single'
        expandedNodes={expandedNodes}
        onExpand={setExpandedNodes}
        selected={selected}
        onSelect={onSelect}
      />
    </div>
  );
}
