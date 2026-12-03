import { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { KubernetesLandingDemo } from '../../../demos/tariffs/KubernetesLandingDemo';
import { TariffsDemo } from '../../../demos/tariffs/TariffsDemo';

const changed = fn();
const connected = fn();
const meta: Meta<typeof TariffsDemo> = {
  title: 'Site/Section/SectionTariffs/Tests/Interaction',
  component: TariffsDemo,
  globals: { brand: 'siteGreen', language: 'ru-RU', layoutType: 'desktop' },
  args: { showPeriod: true, onTabBarChange: changed, onConnect: connected },
};
export default meta;
export const InteractionTest: StoryObj<typeof TariffsDemo> = {
  tags: ['test'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = within(canvas.getAllByTestId('card-tariff')[0]);
    const price = first.getByTestId('card-tariff__price');
    const option = first.getByLabelText('Добавить IP-адрес', { selector: 'input' });
    const connect = first.getByRole('button', { name: 'Подключить' });
    await expect(price).toHaveTextContent('641,23 ₽');
    await userEvent.click(option);
    await expect(option).toBeChecked();
    await expect(price).toHaveTextContent('827,23 ₽');
    await userEvent.click(connect);
    await expect(connected).toHaveBeenLastCalledWith(
      expect.objectContaining({
        planId: '1vCPU1RAM10part',
        data: expect.objectContaining({ networkIsNeeded: true }),
        price: expect.objectContaining({ priceMonthNds: 827.23 }),
      }),
    );
    await userEvent.click(canvas.getByRole('tab', { name: /В\sчас/ }));
    await expect(price).toHaveTextContent('1,11 ₽');
    option.focus();
    await userEvent.keyboard(' ');
    await expect(option).not.toBeChecked();
    await expect(price).toHaveTextContent('0,86 ₽');
    await userEvent.click(connect);
    await expect(connected).toHaveBeenLastCalledWith(
      expect.objectContaining({
        planId: '1vCPU1RAM10part',
        data: expect.objectContaining({ networkIsNeeded: false }),
        price: expect.objectContaining({ priceMonthNds: 641.23 }),
      }),
    );
  },
};

export const ProductCards: StoryObj<typeof TariffsDemo> = {
  tags: ['test'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const calculator = () => canvas.getByRole('link', { name: 'Собрать' });
    await expect(calculator()).toHaveAttribute('href', '/calculator?product=evolutionCloudServer');
    await expect(canvas.getByRole('link', { name: 'Рассчитать в консоли' })).toHaveAttribute(
      'href',
      'https://console.cloud.ru/static-page/login-destination?giga=cost-evolution-compute',
    );

    await userEvent.click(canvas.getByRole('tab', { name: 'Evolution Object Storage' }));
    await expect(changed).toHaveBeenCalledWith('evoS3MainPage');
    await expect(canvas.getByRole('tab', { name: 'Evolution Object Storage' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    const [freeTier, , ice] = canvas.getAllByTestId('card-tariff');
    await expect(within(freeTier).getByTestId('card-tariff__price')).toHaveTextContent('Free tier');
    await expect(freeTier).not.toHaveTextContent('в месяц с НДС');
    await expect(ice).toHaveTextContent('Ледяное');
    await expect(ice).toHaveTextContent('PUT-операции10 000 шт');
    await expect(ice).toHaveTextContent('POST-операции60 000 шт');
    await expect(canvas.getByText('Соберите свое Объектное хранилище S3 в калькуляторе')).toBeVisible();
    await expect(calculator()).toHaveAttribute('href', '/calculator?product=evolutionStorageS3');
    await expect(canvas.queryByRole('link', { name: 'Рассчитать в консоли' })).not.toBeInTheDocument();

    await userEvent.click(canvas.getByRole('tab', { name: 'Evolution Managed Kubernetes' }));
    const cluster = canvas.getAllByTestId('card-tariff')[0];
    await expect(cluster).toHaveTextContent('Конфигурация мастер-узла2 vCPU 4 ГБ RAM');
    await expect(cluster).toHaveTextContent('Гарантированная доля vCPU10%');
    await expect(canvas.getByText('Соберите свой Kubernetes в калькуляторе')).toBeVisible();
    await expect(calculator()).toHaveAttribute('href', '/calculator?product=evolutionKubernetes');
    await expect(canvas.queryByRole('link', { name: 'Рассчитать в консоли' })).not.toBeInTheDocument();
  },
};

export const LandingDiscount: StoryObj<typeof TariffsDemo> = {
  tags: ['test'],
  render: () => <KubernetesLandingDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('card-tariff__price')).toHaveTextContent('297,60 ₽');
    await expect(canvas.getByRole('deletion')).toHaveTextContent('744,00 ₽');
    await expect(canvas.getByText('Скидка 60%')).toBeVisible();
  },
};

export const LandingPriceError: StoryObj<typeof TariffsDemo> = {
  tags: ['test'],
  render: () => <KubernetesLandingDemo status='error' />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('card-tariff__price')).toHaveTextContent('Цена недоступна');
    await userEvent.click(canvas.getByRole('button', { name: 'Подключить' }));
    const dialog = canvas.getByRole('dialog', { name: 'Консультация по Kubernetes' });
    await expect(within(dialog).getByRole('textbox', { name: 'Рабочая почта' })).toBeVisible();
    await userEvent.click(within(dialog).getByRole('button', { name: 'Закрыть' }));
    await expect(dialog).not.toBeVisible();
  },
};
