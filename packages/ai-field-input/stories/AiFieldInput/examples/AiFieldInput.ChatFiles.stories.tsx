import { AiAttachment, ATTACHMENT_TYPE, TEST_IDS as ATTACHMENT_TEST_IDS } from '@ds/ai-attachment';
import { AiFieldBanner, TEST_IDS as BANNER_TEST_IDS, VARIANT } from '@ds/ai-field-banner';
import {
  AiFieldInput,
  AiFieldInputPlusButton,
  AiFieldInputProps,
  AiFieldInputValue,
  SEND_STATE,
  SendState,
} from '@ds/ai-field-input';
import { FileRejection } from '@ds/dropzone';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fireEvent, waitFor, within } from 'storybook/test';

import { DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { FooterRightActions, useStoryTexts } from '../../fixtures';
import { TEST_IDS } from '../../testIds';

const ACCEPT = ['application/pdf', 'text/plain', 'image/*'];
const MAX_SIZE = 5 * 1024 * 1024;

const meta: Meta<typeof AiFieldInput> = {
  title: 'AI/AiFieldInput/Examples/ChatFiles',
  component: AiFieldInput,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { 'data-test-id': TEST_IDS.root },
};

export default meta;
type Story = StoryObj<typeof AiFieldInput>;

type Attachment = { id: string; file: File };

function ChatFilesDemo(args: AiFieldInputProps) {
  const texts = useStoryTexts();
  const [value, setValue] = useState<AiFieldInputValue>([]);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);

  const handleFilesUpload = (files: File[]) =>
    setAttachments(prev => [...prev, ...files.map(file => ({ id: crypto.randomUUID(), file }))]);
  const handleFilesReject = (rejections: FileRejection[]) => setRejected(rejections.map(({ file }) => file.name));
  const removeAttachment = (id: string) => setAttachments(prev => prev.filter(item => item.id !== id));

  const handleSend = (current: AiFieldInputValue, state: SendState) => {
    args.onSend?.(current, state);
    setValue([]);
    setAttachments([]);
  };

  return (
    <AiFieldInput
      {...args}
      value={value}
      onChange={setValue}
      onSend={handleSend}
      // Вложения отправляются и без текста: при файлах кнопка активна явно, без них состояние считает поле.
      send={attachments.length > 0 ? { state: SEND_STATE.Active } : undefined}
      placeholder={texts.files.chatPlaceholder}
      banner={
        rejected.length > 0 ? (
          <AiFieldBanner
            variant={VARIANT.Warning}
            content={texts.files.rejected(rejected.join(', '))}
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
          onRemove={() => removeAttachment(id)}
        />
      ))}
      files={{
        accept: ACCEPT,
        maxSize: MAX_SIZE,
        description: texts.files.chatDropDescription,
        onFilesUpload: handleFilesUpload,
        onFilesReject: handleFilesReject,
      }}
      footerLeftActions={<AiFieldInputPlusButton tooltip={{ content: texts.tooltips.plus }} />}
      footerRightActions={<FooterRightActions />}
    />
  );
}

function filesTransfer(files: File[]): DataTransfer {
  const dataTransfer = new DataTransfer();
  files.forEach(file => dataTransfer.items.add(file));
  return dataTransfer;
}

export const ChatFiles: Story = {
  tags: ['dev', 'test'],
  render: args => (
    <DemoPage>
      <DemoPanel width='wide'>
        <DemoTitle>ChatFiles</DemoTitle>
        <DemoHint>
          Файлы из перетаскивания, «плюса» и буфера встают плитками над текстом. Файлы не того типа или больше 5 МБ
          перечисляются в баннере над полем. С вложениями кнопка отправки активна и без текста.
        </DemoHint>
        <ChatFilesDemo {...args} />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const report = new File(['%PDF-demo'], 'report.pdf', { type: 'application/pdf' });
    const log = new File(['error log'], 'server.log.txt', { type: 'text/plain' });
    const archive = new File(['zip'], 'dump.zip', { type: 'application/zip' });

    await step('drop: accepted files become tiles, rejected ones are listed in the banner', async () => {
      fireEvent.dragEnter(canvas.getByTestId(TEST_IDS.editor), { dataTransfer: filesTransfer([report]) });
      fireEvent.drop(await canvas.findByTestId(TEST_IDS.dropZone), {
        dataTransfer: filesTransfer([report, archive, log]),
      });

      await waitFor(() => expect(canvas.getAllByTestId(ATTACHMENT_TEST_IDS.root)).toHaveLength(2));
      await expect(canvas.getByTestId(BANNER_TEST_IDS.root)).toHaveTextContent('dump.zip');
    });

    await step('paste: a file from the clipboard is attached, not typed', async () => {
      const editor = canvas.getByTestId(TEST_IDS.editor);
      fireEvent.paste(editor, { clipboardData: filesTransfer([log]) });

      await waitFor(() => expect(canvas.getAllByTestId(ATTACHMENT_TEST_IDS.root)).toHaveLength(3));
      await expect(editor).toHaveTextContent('');
    });
  },
};
