import { Button } from '@ds/button';
import { HeroWebinar, HeroWebinarProps } from '@ds/site-hero';
import { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';

import { getFixtureForStatus, START_AT, WEBINAR } from './fixtures';
import styles from './styles.module.scss';

type StoryProps = HeroWebinarProps & {
  showBreadcrumbs: boolean;
  showSpeakers: boolean;
  showPageActions: boolean;
  saved: boolean;
  shareUrl?: string;
  showNavigation: boolean;
};

const meta: Meta<StoryProps> = {
  title: 'Site/Hero/HeroWebinar',
  component: HeroWebinar,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen' },
  args: {
    ...WEBINAR,
    startAt: START_AT,
    showBreadcrumbs: true,
    showSpeakers: true,
    showPageActions: true,
    saved: false,
    showNavigation: true,
    sticky: true,
    onAddToCalendar: fn(),
  },
  argTypes: {
    status: { control: 'radio', options: ['announce', 'record', 'noRecord'] },
    registered: { control: 'boolean' },
    startAt: { control: 'text' },
    startTime: { control: 'number', if: { arg: 'status', eq: 'record' } },
    showBreadcrumbs: { name: '[Stories]: showBreadcrumbs', control: 'boolean' },
    showSpeakers: { name: '[Stories]: showSpeakers', control: 'boolean' },
    showPageActions: { name: '[Stories]: showPageActions', control: 'boolean' },
    pageActions: { table: { disable: true } },
    saved: { name: 'pageActions.saved', control: 'boolean', if: { arg: 'showPageActions' } },
    shareUrl: { name: 'pageActions.shareUrl', control: 'text', if: { arg: 'showPageActions' } },
    showNavigation: { name: '[Stories]: showNavigation', control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

export const Playground: Story = {
  tags: ['dev', 'test'],
  render: function Render({
    showBreadcrumbs,
    showSpeakers,
    showPageActions,
    saved,
    shareUrl,
    showNavigation,
    ...args
  }) {
    const [, updateArgs] = useArgs<StoryProps>();
    const announce = args.status === 'announce';
    const formId = args.formId ?? (announce ? 'form' : 'form-materials');
    const fixture = getFixtureForStatus(args.status);
    return (
      <div className={styles.playground}>
        <HeroWebinar
          {...args}
          formId={formId}
          poster={args.poster === WEBINAR.poster ? fixture.poster : args.poster}
          dateLabel={args.dateLabel === WEBINAR.dateLabel ? fixture.dateLabel : args.dateLabel}
          formatLabel={args.formatLabel ?? fixture.formatLabel}
          breadcrumbs={showBreadcrumbs ? args.breadcrumbs : undefined}
          speakers={showSpeakers ? args.speakers : undefined}
          pageActions={
            showPageActions
              ? { saved, shareUrl, onSavedChange: nextSaved => updateArgs({ saved: nextSaved }) }
              : undefined
          }
          navigation={showNavigation ? args.navigation : undefined}
        />
        {showNavigation && (
          <>
            <section id='about' className={styles.section}>
              <h2>О мероприятии</h2>
              <p>Разберём архитектуру аналитической платформы и выбор облачных сервисов.</p>
            </section>
            <section id='speakers' className={styles.section}>
              <h2>Спикеры</h2>
              {args.speakers?.map(speaker => (
                <p key={speaker.name}>
                  {speaker.name} · {speaker.description}
                </p>
              ))}
            </section>
            <section id='products' className={styles.section}>
              <h2>Продукты</h2>
              <p>Объектное хранилище и сервисы обработки данных.</p>
            </section>
            <section id='materials' className={styles.section}>
              <h2>Материалы</h2>
              <p>Презентация вебинара и чек-лист архитектора.</p>
            </section>
          </>
        )}
        {announce ? (
          <p id={formId} className={styles.formAnchor}>
            Здесь организатор размещает форму регистрации.
          </p>
        ) : (
          <section className={styles.formSection}>
            <h2 id={formId} className={styles.formAnchor}>
              Материалы вебинара
            </h2>
            <form aria-labelledby={formId} onSubmit={event => event.preventDefault()}>
              <label>
                Электронная почта <input name='email' type='email' required />
              </label>
              <Button data-test-id='webinar-example-submit' type='submit' label='Получить материалы' />
            </form>
          </section>
        )}
      </div>
    );
  },
};
