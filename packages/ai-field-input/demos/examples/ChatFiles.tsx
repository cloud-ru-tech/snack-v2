import { AiAttachment, ATTACHMENT_TYPE } from '@ds/ai-attachment';
import { AiFieldBanner, VARIANT } from '@ds/ai-field-banner';
import { AiFieldInput, AiFieldInputPlusButton } from '@ds/ai-field-input';
import { FileRejection } from '@ds/dropzone';
import { useState } from 'react';

type Attachment = { id: string; file: File };

export function ChatFiles() {
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);

  const handleFilesUpload = (files: File[]) =>
    setAttachments(prev => [...prev, ...files.map(file => ({ id: crypto.randomUUID(), file }))]);
  const handleFilesReject = (rejections: FileRejection[]) => setRejected(rejections.map(({ file }) => file.name));

  return (
    <AiFieldInput
      placeholder='Опишите проблему и приложите файлы'
      banner={
        rejected.length > 0 ? (
          <AiFieldBanner
            variant={VARIANT.Warning}
            content={`Не прикреплены: ${rejected.join(', ')}`}
            onClose={() => setRejected([])}
          />
        ) : undefined
      }
      attachments={attachments.map(({ id, file }) => (
        <AiAttachment
          key={id}
          type={ATTACHMENT_TYPE.File}
          fileName={file.name}
          tooltip={file.name}
          onRemove={() => setAttachments(prev => prev.filter(item => item.id !== id))}
        />
      ))}
      files={{
        accept: ['application/pdf', 'text/plain', 'image/*'],
        maxSize: 5 * 1024 * 1024,
        description: 'PDF, TXT и изображения до 5 МБ',
        onFilesUpload: handleFilesUpload,
        onFilesReject: handleFilesReject,
      }}
      footerLeftActions={<AiFieldInputPlusButton />}
      onSend={() => setAttachments([])}
    />
  );
}
