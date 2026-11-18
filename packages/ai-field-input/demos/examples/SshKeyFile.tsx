import { AiFieldInput, AiFieldInputPlusButton, AiFieldInputValue, SECURE_MODE } from '@ds/ai-field-input';
import { UPLOAD_MODE } from '@ds/dropzone';
import { useState } from 'react';

export function SshKeyFile() {
  const [value, setValue] = useState<AiFieldInputValue>([]);
  const [reading, setReading] = useState(false);

  const handleFilesUpload = ([file]: File[]) => {
    setReading(true);
    file
      .text()
      .then(text => setValue([{ type: 'text', text: text.trim() }]))
      .finally(() => setReading(false));
  };

  return (
    <AiFieldInput
      secure={SECURE_MODE.Multiline}
      value={value}
      onChange={setValue}
      onSend={() => setValue([])}
      placeholder='Вставьте приватный SSH-ключ или перетащите файл ключа'
      files={{
        mode: UPLOAD_MODE.Single,
        maxSize: 16 * 1024,
        disabled: reading,
        title: 'Отпустите, чтобы загрузить ключ',
        description: 'Приватная часть SSH-ключа (без .pub)',
        onFilesUpload: handleFilesUpload,
      }}
      footerLeftActions={<AiFieldInputPlusButton tooltip={{ content: 'Прикрепить файл' }} />}
    />
  );
}
