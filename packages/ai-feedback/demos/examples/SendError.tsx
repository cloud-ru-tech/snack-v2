import { Dislike, FORM_STATE } from '@ds/ai-feedback';

const REASONS = [
  { id: 'inaccurate', label: 'Неточно' },
  { id: 'rude', label: 'Грубо' },
  { id: 'wrong', label: 'Не то' },
];

export function SendError() {
  return (
    <Dislike
      defaultChecked
      defaultOpen
      defaultReason='inaccurate'
      state={FORM_STATE.Error}
      showSupport
      reasons={REASONS}
    />
  );
}
