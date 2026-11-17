import { APPEARANCE } from '../constants';
import { Appearance } from '../types';

/** Слои состояний вкладки по оформлению и выбору. */
export const STATE_LAYER: Record<Appearance, { selected: string; default: string }> = {
  [APPEARANCE.Default]: { selected: 'emptyInversionOnColor', default: 'emptyNeutralOnBackground' },
  [APPEARANCE.OnAccent]: { selected: 'emptyDarkOnAccent', default: 'emptyNeutralOnBackground' },
};
