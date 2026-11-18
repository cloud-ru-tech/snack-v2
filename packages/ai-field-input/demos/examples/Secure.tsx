import { AiFieldInput, AiFieldInputValue, SECURE_MODE } from '@ds/ai-field-input';
import { useState } from 'react';

export function Secure() {
  const [value, setValue] = useState<AiFieldInputValue>([]);
  const [saved, setSaved] = useState(false);

  return (
    <AiFieldInput
      secure={SECURE_MODE.Singleline}
      value={value}
      onChange={setValue}
      onSend={() => {
        setSaved(true);
        setValue([]);
      }}
      placeholder='Вставьте API-ключ'
      disclaimer={saved ? 'Ключ отправлен' : undefined}
    />
  );
}
