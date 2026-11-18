import { AiFieldInput, AiFieldInputValue, SECURE_MODE } from '@ds/ai-field-input';
import { useState } from 'react';

export function SecureMultiline() {
  const [value, setValue] = useState<AiFieldInputValue>([]);
  const [saved, setSaved] = useState(false);

  return (
    <AiFieldInput
      secure={SECURE_MODE.Multiline}
      value={value}
      onChange={setValue}
      onSend={() => {
        setSaved(true);
        setValue([]);
      }}
      placeholder='Вставьте приватный SSH-ключ'
      disclaimer={saved ? 'Ключ отправлен' : undefined}
    />
  );
}
