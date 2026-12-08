import { Button } from '@ds/button';
import { LocaleProvider } from '@ds/locale';
import { HeroWebinar } from '@ds/site-hero';
import { isBrowser } from '@ds/utils';
import { useState } from 'react';

import styles from './styles.module.scss';
import calendarFile from './webinar.ics?url';

export function Registration({ poster, sticky = false }: { poster: string; sticky?: boolean }) {
  const [registered, setRegistered] = useState(false);

  function addToCalendar() {
    if (isBrowser()) {
      const link = document.createElement('a');
      link.href = calendarFile;
      link.download = 'postgresql-webinar.ics';
      link.click();
    }
  }

  return (
    <LocaleProvider lang='ru-RU'>
      <HeroWebinar
        data-test-id='webinar-registration-demo'
        title='PostgreSQL под нагрузкой'
        status='announce'
        dateLabel='1 января 2027, 11:00 мск'
        startAt='2027-01-01T11:00:00+03:00'
        poster={poster}
        registeredCount={94}
        registered={registered}
        onAddToCalendar={addToCalendar}
        formId='webinar-registration'
        sticky={sticky}
      />
      <section className={styles.section} data-sticky={sticky || undefined}>
        <h2 id='webinar-registration' className={styles.formAnchor}>
          Регистрация на вебинар
        </h2>
        {registered ? (
          <p role='status'>Регистрация завершена. Событие можно добавить в календарь.</p>
        ) : (
          <form
            className={styles.form}
            aria-labelledby='webinar-registration'
            onSubmit={event => {
              event.preventDefault();
              setRegistered(true);
            }}
          >
            <label className={styles.field}>
              Имя и фамилия
              <input name='name' autoComplete='name' required />
            </label>
            <label className={styles.field}>
              Телефон
              <input name='phone' type='tel' autoComplete='tel' required />
            </label>
            <label className={styles.field}>
              Электронная почта
              <input name='email' type='email' autoComplete='email' required />
            </label>
            <Button data-test-id='webinar-registration-submit' type='submit' label='Зарегистрироваться' />
          </form>
        )}
      </section>
    </LocaleProvider>
  );
}
