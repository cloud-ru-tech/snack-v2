import {
  AiFieldInput,
  AiFieldInputPlusButton,
  AiFieldInputProps,
  AiFieldInputValue,
  SECURE_MODE,
} from '@ds/ai-field-input';
import { AiFieldNotice, VARIANT } from '@ds/ai-field-notice';
import { UPLOAD_MODE } from '@ds/dropzone';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fireEvent, fn, spyOn, userEvent, waitFor, within } from 'storybook/test';

import { DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { useStoryTexts } from '../../fixtures';
import { TEST_IDS } from '../../testIds';

const KEY_MAX_SIZE = 16 * 1024;

const meta: Meta<typeof AiFieldInput> = {
  title: 'AI/AiFieldInput/Examples/SshKeyFile',
  component: AiFieldInput,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: {
    onSend: fn(),
    'data-test-id': TEST_IDS.root,
  },
};

export default meta;
type Story = StoryObj<typeof AiFieldInput>;

function SshKeyFileDemo(args: AiFieldInputProps) {
  const texts = useStoryTexts();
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
      {...args}
      secure={SECURE_MODE.Multiline}
      value={value}
      onChange={setValue}
      placeholder={texts.files.sshPlaceholder}
      banner={<AiFieldNotice variant={VARIANT.Ssh} />}
      files={{
        mode: UPLOAD_MODE.Single,
        maxSize: KEY_MAX_SIZE,
        disabled: reading,
        title: texts.files.sshDropTitle,
        description: texts.files.sshDropDescription,
        onFilesUpload: handleFilesUpload,
      }}
      footerLeftActions={<AiFieldInputPlusButton tooltip={{ content: texts.files.attachFile }} />}
    />
  );
}

function filesTransfer(files: File[]): DataTransfer {
  const dataTransfer = new DataTransfer();
  files.forEach(file => dataTransfer.items.add(file));
  return dataTransfer;
}

export const SshKeyFile: Story = {
  tags: ['dev', 'test'],
  render: args => (
    <DemoPage>
      <DemoPanel width='wide'>
        <DemoTitle>SshKeyFile</DemoTitle>
        <DemoHint>
          Файл ключа, перетащенный на поле или выбранный кнопкой «плюс», читается и встаёт в поле скрытым текстом. Из
          нескольких файлов берётся первый.
        </DemoHint>
        <SshKeyFileDemo {...args} />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const keyFile = new File(['ssh-ed25519 AAAAdemo user@host\n'], 'id_ed25519.pub', { type: 'text/plain' });
    const otherFile = new File(['other'], 'notes.txt', { type: 'text/plain' });

    await step('drag: the drop zone covers the field', async () => {
      fireEvent.dragEnter(canvas.getByTestId(TEST_IDS.secureInput), { dataTransfer: filesTransfer([keyFile]) });
      await expect(await canvas.findByTestId(TEST_IDS.dropZone)).toBeVisible();
      await expect(canvas.getByTestId(TEST_IDS.field)).not.toBeVisible();
    });

    await step('drop: only the first file is read into the value', async () => {
      fireEvent.drop(canvas.getByTestId(TEST_IDS.dropZone), { dataTransfer: filesTransfer([keyFile, otherFile]) });

      await waitFor(() => expect(canvas.queryByTestId(TEST_IDS.dropZone)).toBeNull());
      await waitFor(() =>
        expect(canvas.getByTestId(TEST_IDS.secureInput)).toHaveValue('ssh-ed25519 AAAAdemo user@host'),
      );
    });

    await step('plus: a file chosen with the button replaces the value', async () => {
      const input = canvas.getByTestId<HTMLInputElement>(TEST_IDS.fileInput);
      // Нативный диалог в тестовой среде не нужен: выбор файла подставляется в input вручную.
      const click = spyOn(input, 'click').mockImplementation(() => undefined);
      const nextKey = new File(['ssh-rsa AAAAnext user@host'], 'id_rsa', { type: '' });

      await userEvent.click(canvas.getByTestId(TEST_IDS.plus));
      expect(click).toHaveBeenCalledTimes(1);
      input.files = filesTransfer([nextKey]).files;
      fireEvent.change(input);

      await waitFor(() => expect(canvas.getByTestId(TEST_IDS.secureInput)).toHaveValue('ssh-rsa AAAAnext user@host'));
      click.mockRestore();
    });
  },
};
