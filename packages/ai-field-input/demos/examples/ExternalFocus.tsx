import { AiFieldInput } from '@ds/ai-field-input';
import { APPEARANCE, Button, VIEW } from '@ds/button';
import { useRef } from 'react';

export function ExternalFocus() {
  const fieldRef = useRef<HTMLElement>(null);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div>
        <Button
          label='Ответить'
          view={VIEW.Outline}
          appearance={APPEARANCE.Neutral}
          onClick={() => fieldRef.current?.focus()}
        />
      </div>
      <AiFieldInput inputRef={fieldRef} placeholder='Спросите что-нибудь' />
    </div>
  );
}
