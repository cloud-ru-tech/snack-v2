import { LAYOUT_TYPE } from '@ds/adaptive';
import { Button } from '@ds/button';
import { HeroMain, HeroMainProps } from '@ds/site-hero';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { BACKGROUND, getDemoPromos, PROMOS, SUBTITLE, TITLE } from '../../demos/HeroMain/fixtures';
import { TEST_IDS } from '../../src/components/HeroMain/constants';

function ControlledHero(props: HeroMainProps) {
  const [page, setPage] = useState(0);

  return <HeroMain {...props} state={{ page, onChange: setPage }} />;
}

function ChangingPromosHero(props: HeroMainProps) {
  const [promos, setPromos] = useState(props.promos);

  return (
    <>
      <button type='button' onClick={() => setPromos(props.promos?.slice(0, 1))}>
        Оставить одно предложение
      </button>
      <HeroMain {...props} promos={promos} />
    </>
  );
}

const meta: Meta<typeof HeroMain> = {
  title: 'Site/Hero/HeroMain',
  component: HeroMain,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: {
    title: TITLE,
    subtitle: SUBTITLE,
    backgroundImage: BACKGROUND,
    promos: PROMOS,
  },
  argTypes: {
    actions: { control: false },
    container: { control: 'radio', options: ['new', 'old'] },
    promos: { control: 'object' },
    autoSwipe: { control: { type: 'number', min: 0 } },
  },
};

export default meta;
type Story = StoryObj<typeof HeroMain>;

export const Playground: Story = { tags: ['dev', 'test'] };
export const FigmaLayout: Story = {
  tags: ['dev', 'test'],
  args: { promos: undefined },
  render: (args, { globals }) => <HeroMain {...args} promos={args.promos ?? getDemoPromos(globals.layoutType)} />,
};
export const WithActionsAndFacts: Story = {
  args: {
    actions: (
      <>
        <Button as='a' href='#console' appearance='primary' size='l' label='Войти в консоль' />
        <Button as='a' href='#calculator' appearance='neutral' size='l' label='Рассчитать стоимость' />
      </>
    ),
    facts: [
      { value: 'Tier III', caption: '9 дата-центров в России' },
      { value: '100+', caption: 'сервисов для любых задач' },
      { value: 'ПДн, ГИС, КИИ', caption: 'сертификаты безопасности' },
    ],
  },
};
export const WithoutPromos: Story = { tags: ['dev', 'test'], args: { promos: [] } };
export const WithoutBackground: Story = { tags: ['dev', 'test'], args: { backgroundImage: undefined } };
export const SinglePromo: Story = { tags: ['dev', 'test'], args: { promos: PROMOS.slice(0, 1) } };
export const ChangingPromos: Story = { tags: ['dev', 'test'], render: args => <ChangingPromosHero {...args} /> };
export const AutoSwipe: Story = { tags: ['dev', 'test'], args: { autoSwipe: 3 } };
export const WithoutImages: Story = {
  tags: ['dev', 'test'],
  args: { promos: PROMOS.map(promo => ({ ...promo, image: undefined })) },
};
export const LongContent: Story = {
  tags: ['dev', 'test'],
  args: {
    title:
      'Облачная инфраструктура и искусственный интеллект для развития вашего бизнеса и сложных технологических проектов',
    promos: PROMOS.map(promo => ({
      ...promo,
      title: 'Как спланировать перенос приложений в облако и сохранить доступ к сервисам во время миграции',
      description:
        'Разберём, как оценить нагрузку на приложения, рассчитать объём хранилища и выбрать схему резервного копирования. На примере интернет-магазина покажем, как переносить сервисы по очереди и проверять их работу после каждого этапа.',
    })),
  },
};
export const PromoAction: Story = {
  tags: ['dev', 'test'],
  args: {
    promos: [{ id: 'action', title: 'Попробовать облако', description: 'Откройте новые возможности.', onClick: fn() }],
  },
  play: async ({ canvasElement, args }) => {
    const card = within(canvasElement).getByRole('button', { name: 'Попробовать облако' });

    card.focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.promos?.[0].onClick).toHaveBeenCalledTimes(1);
  },
};
export const DisabledPromo: Story = { tags: ['dev', 'test'], args: { promos: [{ ...PROMOS[0], disabled: true }] } };
export const Controlled: Story = {
  tags: ['dev', 'test'],
  render: args => <ControlledHero {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const pagination = within(canvas.getByTestId(TEST_IDS.pagination));
    const secondPage = pagination.getAllByRole('button')[1];

    await userEvent.click(secondPage);
    await waitFor(() => expect(secondPage).toHaveAttribute('aria-pressed', 'true'));
  },
};
export const Navigation: Story = {
  tags: ['dev', 'test'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId(TEST_IDS.root);
    const pagination = within(canvas.getByTestId(TEST_IDS.pagination)).getAllByRole('button');

    if (root.dataset.layoutType === LAYOUT_TYPE.Desktop || root.dataset.layoutType === LAYOUT_TYPE.DesktopSmall) {
      await userEvent.click(canvas.getByTestId(TEST_IDS.next));
    } else {
      await userEvent.click(pagination[1]);
    }

    await waitFor(() => expect(pagination[1]).toHaveAttribute('aria-pressed', 'true'));
  },
};
