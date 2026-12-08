import { SectionPartners } from '@ds/site-section';
import { useState } from 'react';

import { ALL_CASES_LINK, PARTNERS } from '../../stories/SectionPartners/fixtures';

export function Partners() {
  const [partner, setPartner] = useState(PARTNERS[0].value);

  return (
    <SectionPartners
      container='new'
      title='Истории партнёров'
      items={PARTNERS}
      value={partner}
      onChange={setPartner}
      allCasesLink={ALL_CASES_LINK}
    />
  );
}
