import { CardFeature } from '@ds/site-card-feature';
import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { DemoPage, DemoPanel } from '#storybook/components';

import { CARD_PROPS, TAGS, TEST_IMAGE_SRC } from '../fixtures';
import styles from '../styles.module.scss';
import { TEST_IDS } from '../testIds';

const meta: Meta<typeof CardFeature> = {
  title: 'Site/CardFeature/Tests/Interaction',
  component: CardFeature,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { ...CARD_PROPS, onClick: fn() },
};

export default meta;
type Story = StoryObj<typeof CardFeature>;

const LINK_TAGS = [{ label: 'Открыть документацию', href: '#feature-docs', 'data-test-id': TEST_IDS.tagLink }];

export const InteractionTest: Story = {
  tags: ['test', 'dev'],
  render: args => (
    <DemoPage>
      <DemoPanel>
        <div className={styles.playground}>
          <CardFeature {...args} href={undefined} />
          <CardFeature {...args} href='#disabled-feature' disabled data-test-id={TEST_IDS.disabledLink} />
          <CardFeature {...args} href={undefined} onClick={undefined} tags={TAGS} data-test-id={TEST_IDS.tags} />
          <CardFeature title='Документация' data-test-id={TEST_IDS.tagLinkCard} tags={LINK_TAGS} />
          <CardFeature
            title='Местоположение'
            icon={{ src: TEST_IMAGE_SRC, alt: 'Москва' }}
            data-test-id={TEST_IDS.describedIcon}
          />
          <CardFeature
            title='Декоративная иконка'
            icon={{ src: TEST_IMAGE_SRC }}
            data-test-id={TEST_IDS.decorativeIcon}
          />
          <CardFeature
            title='Иконка во фрагменте'
            icon={
              <>
                <img src={TEST_IMAGE_SRC} alt='Казань' />
              </>
            }
            data-test-id={TEST_IDS.fragmentIcon}
          />
          <CardFeature
            title='Массив иконок'
            icon={[<img key='city' src={TEST_IMAGE_SRC} alt='Тула' />]}
            data-test-id={TEST_IDS.arrayIcon}
          />
        </div>
      </DemoPanel>
    </DemoPage>
  ),
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId(TEST_IDS.root);

    await step('disabled link prevents navigation and callbacks', async () => {
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      await expect(canvas.getByTestId(TEST_IDS.disabledLink).dispatchEvent(event)).toBe(false);
      await expect(args.onClick).not.toHaveBeenCalled();
    });

    await step('click and keyboard activate the button card', async () => {
      await userEvent.click(card);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
      card.focus();
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard(' ');
      await expect(args.onClick).toHaveBeenCalledTimes(3);
    });

    await step('only the first two tags are displayed', async () => {
      await expect(canvas.getByTestId(TEST_IDS.firstTag)).toBeVisible();
      await expect(canvas.getByTestId(TEST_IDS.secondTag)).toBeVisible();
      await expect(canvas.queryByTestId(TEST_IDS.hiddenTag)).not.toBeInTheDocument();
    });

    await step('static cards preserve tag link navigation', async () => {
      const link = canvas.getByTestId(TEST_IDS.tagLink);
      await expect(link).toHaveAttribute('href', '#feature-docs');
      let preventedByCard = true;
      canvasElement.addEventListener(
        'click',
        event => {
          preventedByCard = event.defaultPrevented;
          // Отменяем только навигацию тестового iframe, после обработчика карточки.
          event.preventDefault();
        },
        { once: true },
      );
      link.focus();
      await userEvent.keyboard('{Enter}');
      await expect(preventedByCard).toBe(false);
    });

    await step('explicit image descriptions remain accessible', async () => {
      await expect(
        within(canvas.getByTestId(TEST_IDS.describedIcon)).getByRole('img', { name: 'Москва' }),
      ).toBeVisible();
      await expect(within(canvas.getByTestId(TEST_IDS.decorativeIcon)).queryByRole('img')).not.toBeInTheDocument();
      await expect(
        within(canvas.getByTestId(TEST_IDS.fragmentIcon)).getByRole('img', { name: 'Казань' }),
      ).toBeVisible();
      await expect(within(canvas.getByTestId(TEST_IDS.arrayIcon)).getByRole('img', { name: 'Тула' })).toBeVisible();
    });
  },
};
