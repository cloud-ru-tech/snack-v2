import { Button } from 'storybook/internal/components';
import { API } from 'storybook/manager-api';
import { styled } from 'storybook/theming';

import { SIDEBAR_MODE, SidebarMode } from './constants';
import { setMode } from './indexSync';
import { modeStore, useStoreValue } from './state';

const MODE_LABEL: Record<SidebarMode, string> = {
  [SIDEBAR_MODE.Alphabetical]: 'по алфавиту',
  [SIDEBAR_MODE.Categories]: 'по категориям',
};

function AlphabeticalIcon() {
  return (
    <svg width={14} height={14} viewBox='0 0 14 14' fill='currentColor' aria-hidden>
      <text x='0' y='6' fontSize='6.5' fontWeight='700' fontFamily='inherit'>
        A
      </text>
      <text x='0' y='13.5' fontSize='6.5' fontWeight='700' fontFamily='inherit'>
        Z
      </text>
      <path d='M10 1.5h1.2v8.3l1.4-1.4.85.85L10.6 12.1 7.75 9.25l.85-.85 1.4 1.4z' />
    </svg>
  );
}

function CategoriesIcon() {
  return (
    <svg width={14} height={14} viewBox='0 0 14 14' fill='currentColor' aria-hidden>
      <rect x='1' y='1.5' width='6' height='2.2' rx='0.6' />
      <rect x='4' y='5.9' width='9' height='2.2' rx='0.6' />
      <rect x='4' y='10.3' width='9' height='2.2' rx='0.6' />
      <path d='M1.9 3.7h1.2v8.2H4v1.2H1.9zM3.1 6.4H4v1.2h-.9z' />
    </svg>
  );
}

/** Повторяет стили штатной кнопки «+» у поиска (`CreateNewStoryButton` в Storybook 10.5). */
const SidebarButton = styled(Button)(({ theme }) => ({
  color: theme.textMutedColor,
  width: 32,
  height: 32,
  flexShrink: 0,
  borderRadius: theme.appBorderRadius + 2,
}));

type ModeButtonProps = {
  api: API;
  /** `sidebar` — рядом с поиском, в рамке как у «+»; `toolbar` — запасной вид в тулбаре. */
  placement: 'sidebar' | 'toolbar';
};

export function ModeButton({ api, placement }: ModeButtonProps) {
  const mode = useStoreValue(modeStore);
  const next = mode === SIDEBAR_MODE.Alphabetical ? SIDEBAR_MODE.Categories : SIDEBAR_MODE.Alphabetical;
  const label = `Сайдбар: ${MODE_LABEL[mode]}. Переключить ${MODE_LABEL[next]}`;
  const icon = mode === SIDEBAR_MODE.Alphabetical ? <AlphabeticalIcon /> : <CategoriesIcon />;
  const onClick = () => setMode(api, next);

  return placement === 'sidebar' ? (
    <SidebarButton data-sidebar-mode={mode} ariaLabel={label} variant='outline' padding='small' onClick={onClick}>
      {icon}
    </SidebarButton>
  ) : (
    <Button data-sidebar-mode={mode} ariaLabel={label} variant='ghost' padding='small' onClick={onClick}>
      {icon}
    </Button>
  );
}
