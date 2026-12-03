import { Dislike } from '@ds/ai-feedback';

const REASONS = [
  { id: 'inaccurate', label: 'Неточно' },
  { id: 'rude', label: 'Грубо' },
  { id: 'wrong', label: 'Не то' },
];

export function WithReasons() {
  return <Dislike reasons={REASONS} />;
}
