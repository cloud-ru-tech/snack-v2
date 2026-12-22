import { Button } from '@ds/button';
import { LocaleProvider } from '@ds/locale';
import { HeroWebinar, type HeroWebinarProps } from '@ds/site-hero';
import { useState } from 'react';

import styles from './styles.module.scss';

const MATERIALS = ['Презентация', 'Код примеров', 'Чек-лист'];

type MaterialsProps = Pick<HeroWebinarProps, 'poster' | 'video' | 'startTime' | 'sticky'>;

export function Materials({ poster, video, startTime, sticky = false }: MaterialsProps) {
  const [saved, setSaved] = useState(false);
  const [requested, setRequested] = useState<string[]>([]);
  const [showSelectionError, setShowSelectionError] = useState(false);

  return (
    <LocaleProvider lang='ru-RU'>
      <HeroWebinar
        data-test-id='webinar-materials-demo'
        title='PostgreSQL под нагрузкой'
        status={video ? 'record' : 'noRecord'}
        dateLabel='29 сентября, 11:00 мск'
        poster={poster}
        video={video}
        startTime={startTime}
        speakers={[
          { name: 'Мария Иванова', description: 'Архитектор облачных решений' },
          { name: 'Алексей Петров', description: 'Инженер баз данных' },
        ]}
        pageActions={{ saved, onSavedChange: setSaved }}
        formId='webinar-materials'
        sticky={sticky}
      />
      <section className={styles.section} data-sticky={sticky || undefined}>
        <h2 id='webinar-materials' className={styles.formAnchor}>
          Материалы вебинара
        </h2>
        {requested.length > 0 ? (
          <p role='status'>Запрос принят. Выбранные материалы — {requested.join(', ')}.</p>
        ) : (
          <form
            className={styles.form}
            aria-labelledby='webinar-materials'
            onSubmit={event => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const selected = MATERIALS.filter(material => data.has(material));
              if (!selected.length) {
                setShowSelectionError(true);
                return;
              }
              setRequested(selected);
            }}
          >
            <fieldset className={styles.choices}>
              <legend>Какие материалы нужны?</legend>
              {MATERIALS.map(material => (
                <label key={material}>
                  <input type='checkbox' name={material} defaultChecked onChange={() => setShowSelectionError(false)} />
                  {material}
                </label>
              ))}
              {showSelectionError && <span role='alert'>Выберите хотя бы один материал.</span>}
            </fieldset>
            <label className={styles.field}>
              Электронная почта
              <input name='email' type='email' autoComplete='email' required />
            </label>
            <Button data-test-id='webinar-materials-submit' type='submit' label='Получить материалы' />
          </form>
        )}
      </section>
    </LocaleProvider>
  );
}
