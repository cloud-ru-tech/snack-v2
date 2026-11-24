import { useAdaptiveLayout } from '@ds/adaptive';
import { HeroMain } from '@ds/site-hero';

import { BACKGROUND, getDemoPromos, SUBTITLE, TITLE } from './fixtures';

export function HeroMainDemo() {
  const { layoutType } = useAdaptiveLayout();

  return <HeroMain title={TITLE} subtitle={SUBTITLE} backgroundImage={BACKGROUND} promos={getDemoPromos(layoutType)} />;
}
