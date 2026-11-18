import { AiFieldInput, AiFieldInputPlusButton } from '@ds/ai-field-input';
import { Button } from '@ds/button';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fireEvent, fn, spyOn, userEvent, waitFor, within } from 'storybook/test';

import { DemoHint, DemoPage, DemoPanel, DemoTitle } from '#storybook/components';

import { TEST_IDS } from '../../testIds';

const NO_FILES_ROOT_TEST_ID = 'ai-field-input-no-files';
const FILES_DISABLED_TOGGLE_TEST_ID = 'ai-field-input-toggle-files-disabled';
const DISABLED_TOGGLE_TEST_ID = 'ai-field-input-toggle-disabled';

const onFilesUpload = fn();
const onOuterDrop = fn();

const meta: Meta<typeof AiFieldInput> = {
  title: 'AI/AiFieldInput/Tests/FileDrop',
  component: AiFieldInput,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof AiFieldInput>;

function FileDropHarness() {
  const [filesDisabled, setFilesDisabled] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <>
      {/* Внешняя зона потребителя: сброс на поле до неё доходить не должен. */}
      <div onDrop={onOuterDrop}>
        <AiFieldInput
          data-test-id={TEST_IDS.root}
          disabled={disabled}
          files={{ onFilesUpload, disabled: filesDisabled }}
          footerLeftActions={<AiFieldInputPlusButton />}
        />
      </div>
      <Button
        label='Toggle files.disabled'
        data-test-id={FILES_DISABLED_TOGGLE_TEST_ID}
        onClick={() => setFilesDisabled(prev => !prev)}
      />
      <Button
        label='Toggle disabled'
        data-test-id={DISABLED_TOGGLE_TEST_ID}
        onClick={() => setDisabled(prev => !prev)}
      />
      <AiFieldInput data-test-id={NO_FILES_ROOT_TEST_ID} />
    </>
  );
}

// В браузере `fireEvent` подменяет `dataTransfer` и `clipboardData` новым `DataTransfer` и переносит в него только
// собственные свойства переданного. У настоящего `DataTransfer` `types` и `files` — геттеры прототипа,
// поэтому без копии в собственные свойства поле получает пустой `types`.
function exposeTransferFields(dataTransfer: DataTransfer): DataTransfer {
  Object.defineProperty(dataTransfer, 'types', { value: dataTransfer.types });
  Object.defineProperty(dataTransfer, 'files', { value: dataTransfer.files });
  return dataTransfer;
}

function filesTransfer(files: File[]): DataTransfer {
  const dataTransfer = new DataTransfer();
  files.forEach(file => dataTransfer.items.add(file));
  return exposeTransferFields(dataTransfer);
}

function textTransfer(text: string): DataTransfer {
  const dataTransfer = new DataTransfer();
  dataTransfer.setData('text/plain', text);
  return exposeTransferFields(dataTransfer);
}

export const FileDrop: Story = {
  tags: ['test', 'dev'],
  render: () => (
    <DemoPage>
      <DemoPanel width='wide'>
        <DemoTitle>FileDrop</DemoTitle>
        <DemoHint>
          Зона сброса появляется только для файлов и держится, пока курсор внутри поля; сброс вызывает загрузку один раз
          и не доходит до внешней зоны; «плюс» открывает выбор файла; вставка файла не попадает в текст; выключенное
          поле файлы не принимает; поле без `files` перетаскивание не обрабатывает.
        </DemoHint>
        <FileDropHarness />
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement, step }) => {
    onFilesUpload.mockClear();
    onOuterDrop.mockClear();

    const canvas = within(canvasElement);
    const field = within(canvas.getByTestId(TEST_IDS.root));
    const root = canvas.getByTestId(TEST_IDS.root);
    const editor = await field.findByTestId(TEST_IDS.editor);
    const footer = field.getByTestId(TEST_IDS.footer);
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });

    await step('drag: text does not show the drop zone', async () => {
      fireEvent.dragEnter(editor, { dataTransfer: textTransfer('selected text') });
      await expect(field.queryByTestId(TEST_IDS.dropZone)).toBeNull();
    });

    await step('drag: nested enter and leave keep the zone until the cursor leaves the field', async () => {
      fireEvent.dragEnter(root, { dataTransfer: filesTransfer([file]) });
      fireEvent.dragEnter(editor, { dataTransfer: filesTransfer([file]) });
      fireEvent.dragLeave(root, { dataTransfer: filesTransfer([file]) });
      await expect(await field.findByTestId(TEST_IDS.dropZone)).toBeVisible();

      fireEvent.dragLeave(editor, { dataTransfer: filesTransfer([file]) });
      await waitFor(() => expect(field.queryByTestId(TEST_IDS.dropZone)).toBeNull());
    });

    await step('drop: upload is called once, the outer zone gets nothing', async () => {
      fireEvent.dragEnter(footer, { dataTransfer: filesTransfer([file]) });
      const zone = await field.findByTestId(TEST_IDS.dropZone);

      // `fireEvent` возвращает `false`, если событие отменили.
      await expect(fireEvent.drop(zone, { dataTransfer: filesTransfer([file]) })).toBe(false);
      expect(onFilesUpload).toHaveBeenCalledTimes(1);
      expect(onFilesUpload).toHaveBeenCalledWith([file]);
      expect(onOuterDrop).not.toHaveBeenCalled();
      await waitFor(() => expect(field.queryByTestId(TEST_IDS.dropZone)).toBeNull());
    });

    await step('plus: opens the file picker with a reset value, the same file is accepted again', async () => {
      onFilesUpload.mockClear();
      const input = field.getByTestId<HTMLInputElement>(TEST_IDS.fileInput);
      const valuesOnOpen: string[] = [];
      // Нативный диалог в тестовой среде не нужен: проверяется, что поле сбросило значение и открыло выбор.
      const click = spyOn(input, 'click').mockImplementation(() => valuesOnOpen.push(input.value));

      for (let attempt = 0; attempt < 2; attempt += 1) {
        await userEvent.click(field.getByTestId(TEST_IDS.plus));
        input.files = filesTransfer([file]).files;
        fireEvent.change(input);
      }

      expect(click).toHaveBeenCalledTimes(2);
      expect(valuesOnOpen).toEqual(['', '']);
      expect(onFilesUpload).toHaveBeenCalledTimes(2);
      click.mockRestore();
    });

    await step('paste: a file goes to upload, text goes to the editor', async () => {
      onFilesUpload.mockClear();

      await expect(fireEvent.paste(editor, { clipboardData: filesTransfer([file]) })).toBe(false);
      expect(onFilesUpload).toHaveBeenCalledWith([file]);

      await userEvent.click(editor);
      await userEvent.paste('pasted text');
      await waitFor(() => expect(editor).toHaveTextContent('pasted text'));
      expect(onFilesUpload).toHaveBeenCalledTimes(1);
    });

    await step('files.disabled: no drop zone and no upload', async () => {
      onFilesUpload.mockClear();
      await userEvent.click(canvas.getByTestId(FILES_DISABLED_TOGGLE_TEST_ID));

      fireEvent.dragEnter(editor, { dataTransfer: filesTransfer([file]) });
      await expect(field.queryByTestId(TEST_IDS.dropZone)).toBeNull();
      fireEvent.paste(editor, { clipboardData: filesTransfer([file]) });
      expect(onFilesUpload).not.toHaveBeenCalled();

      await userEvent.click(canvas.getByTestId(FILES_DISABLED_TOGGLE_TEST_ID));
    });

    await step('disabled field: no drop zone and no upload even with files', async () => {
      onFilesUpload.mockClear();
      await userEvent.click(canvas.getByTestId(DISABLED_TOGGLE_TEST_ID));

      fireEvent.dragEnter(editor, { dataTransfer: filesTransfer([file]) });
      await expect(field.queryByTestId(TEST_IDS.dropZone)).toBeNull();
      fireEvent.paste(editor, { clipboardData: filesTransfer([file]) });
      expect(onFilesUpload).not.toHaveBeenCalled();

      await userEvent.click(canvas.getByTestId(DISABLED_TOGGLE_TEST_ID));
    });

    await step('without files: no hidden input, drop is not handled', async () => {
      const plain = within(canvas.getByTestId(NO_FILES_ROOT_TEST_ID));
      const plainEditor = await plain.findByTestId(TEST_IDS.editor);

      await expect(plain.queryByTestId(TEST_IDS.fileInput)).toBeNull();
      fireEvent.dragEnter(plainEditor, { dataTransfer: filesTransfer([file]) });
      await expect(plain.queryByTestId(TEST_IDS.dropZone)).toBeNull();
      await expect(
        fireEvent.dragOver(canvas.getByTestId(NO_FILES_ROOT_TEST_ID), { dataTransfer: filesTransfer([file]) }),
      ).toBe(true);
    });
  },
};
