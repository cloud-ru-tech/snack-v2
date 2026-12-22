import { AdaptiveProvider, LAYOUT_TYPE } from '@ds/adaptive';
import { HeroWebinar } from '@ds/site-hero';
import { ChildThemeProvider, PLATFORM } from '@ds/theme';
import { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';

import { StoryTable } from '#storybook/components';

import { getFixtureForStatus, START_AT, WEBINAR } from './fixtures';
import styles from './styles.module.scss';

const meta: Meta<typeof HeroWebinar> = {
  title: 'Site/Hero/HeroWebinar',
  component: HeroWebinar,
  globals: { brand: 'siteGreen', language: 'ru-RU' },
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj<typeof HeroWebinar>;

const LAYOUTS = [
  { layout: LAYOUT_TYPE.Desktop, width: styles.desktop },
  { layout: LAYOUT_TYPE.Tablet, width: styles.tablet },
  { layout: LAYOUT_TYPE.Mobile, width: styles.mobile },
];

const STATES = [
  { label: 'Анонс', status: 'announce', registered: false },
  { label: 'После регистрации', status: 'announce', registered: true },
  { label: 'Запись', status: 'record', registered: false },
  { label: 'Без записи', status: 'noRecord', registered: false },
] as const;

export const VisualMatrix: Story = {
  tags: ['dev', 'test'],
  render: () => (
    <StoryTable
      className={styles.matrix}
      sectionTitle='Статус вебинара и раскладка'
      firstColumnHeader='Состояние'
      columnHeaders={LAYOUTS.map(({ layout }) => layout)}
      cellAlign='start'
      rows={STATES.map(({ label, status, registered }) => ({
        variantLabel: label,
        cells: LAYOUTS.map(({ layout, width }) => (
          <AdaptiveProvider key={layout} layoutType={layout}>
            <ChildThemeProvider
              className={width}
              value={{ platform: layout === LAYOUT_TYPE.Desktop ? PLATFORM.WebDesktop : PLATFORM.WebMobile }}
            >
              <HeroWebinar
                {...WEBINAR}
                {...getFixtureForStatus(status)}
                startAt={START_AT}
                status={status}
                registered={registered}
                pageActions={{ saved: false, onSavedChange: fn() }}
                sticky={false}
                formId={status === 'announce' ? 'form' : 'form-materials'}
                onAddToCalendar={fn()}
              />
            </ChildThemeProvider>
          </AdaptiveProvider>
        )),
      }))}
    />
  ),
};
