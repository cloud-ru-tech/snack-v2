import { BottomSheet, TEST_IDS as BOTTOM_SHEET_TEST_IDS } from '@ds/bottom-sheet';
import { ArrowLeftSVG, ChevronRightSVG } from '@ds/icons/interface/system';
import { Item, List, MODE, SIZE, TEST_IDS as LIST_TEST_IDS } from '@ds/list';
import { useLayoutEffect, ValueOf } from '@ds/utils';
import { useEffect, useRef, useState } from 'react';

import { TEST_IDS } from '../../constants';
import { aiFieldInputLocale } from '../../locale';
import { AiFieldInputModelSheetOption, AiFieldInputModelSheetProps } from '../../types';
import styles from './styles.module.scss';

const LEVEL = {
  Overview: 'overview',
  Models: 'models',
  Efforts: 'efforts',
} as const;

type Level = ValueOf<typeof LEVEL>;

const EMPTY_OPTIONS: AiFieldInputModelSheetOption[] = [];

export function AiFieldInputModelSheet({
  open,
  onClose,
  models,
  modelId,
  onModelSelect,
  efforts = EMPTY_OPTIONS,
  effortId,
  onEffortSelect,
  'aria-label': ariaLabel,
  'data-test-id': dataTestId = TEST_IDS.modelSheet,
  ...rest
}: AiFieldInputModelSheetProps) {
  const { t } = aiFieldInputLocale.useTranslations();
  const [level, setLevel] = useState<Level>(LEVEL.Overview);
  const [pinBack, setPinBack] = useState(false);
  const listRef = useRef<HTMLElement>(null);
  const previousLevel = useRef(level);

  useEffect(() => {
    if (!open) setLevel(LEVEL.Overview);
  }, [open]);

  useLayoutEffect(() => {
    const levelChanged = previousLevel.current !== level;
    previousLevel.current = level;
    if (open && levelChanged) {
      const list = listRef.current;
      list?.closest(`[data-test-id='${BOTTOM_SHEET_TEST_IDS.body}']`)?.scrollTo({ top: 0 });
      list?.focus({ preventScroll: true });
    }
  }, [open, level]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const body = list?.closest(`[data-test-id='${BOTTOM_SHEET_TEST_IDS.body}']`);

    if (!open || level === LEVEL.Overview || !list || !body) {
      setPinBack(false);
      return;
    }

    const measureOverflow = () => {
      // Переполнение считаем без разделителя, добавленного закреплением.
      const separator = list.querySelector(`[data-test-id='${LIST_TEST_IDS.pinTopGroupItem}'] > [role='separator']`);
      const addedHeight = separator?.getBoundingClientRect().height ?? 0;
      setPinBack(body.scrollHeight > body.clientHeight + addedHeight);
    };

    measureOverflow();
    if (typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(measureOverflow);
    observer.observe(body);
    observer.observe(list);

    return () => observer.disconnect();
  }, [open, level]);

  const selectedId = level === LEVEL.Models ? modelId : effortId;

  function goBack() {
    setLevel(LEVEL.Overview);
  }

  function openModels() {
    setLevel(LEVEL.Models);
  }

  function openEfforts() {
    setLevel(LEVEL.Efforts);
  }

  function selectOption(id: string) {
    if (level === LEVEL.Models) onModelSelect(id);
    else onEffortSelect?.(id);
    goBack();
  }

  let items: Item[];
  let pinTop: Item[] | undefined;
  if (level === LEVEL.Overview) {
    items = [
      {
        id: LEVEL.Models,
        'data-test-id': TEST_IDS.modelSheetItem(LEVEL.Models),
        content: {
          'data-test-id': TEST_IDS.modelSheetItemContent(LEVEL.Models),
          label: t('model'),
          caption: models.find(model => model.id === modelId)?.label,
        },
        afterContent: <ChevronRightSVG />,
        disabled: models.length === 0,
        onClick: openModels,
      },
      {
        id: LEVEL.Efforts,
        'data-test-id': TEST_IDS.modelSheetItem(LEVEL.Efforts),
        content: {
          'data-test-id': TEST_IDS.modelSheetItemContent(LEVEL.Efforts),
          label: t('effort'),
          caption: efforts.find(effort => effort.id === effortId)?.label,
        },
        afterContent: <ChevronRightSVG />,
        disabled: efforts.length === 0 || !onEffortSelect,
        onClick: openEfforts,
      },
    ];
  } else {
    const options: readonly AiFieldInputModelSheetOption[] = level === LEVEL.Models ? models : efforts;
    const back: Item = {
      'data-test-id': TEST_IDS.modelSheetItem('back'),
      content: { 'data-test-id': TEST_IDS.modelSheetItemContent('back'), label: t('back') },
      beforeContent: <ArrowLeftSVG />,
      className: styles.back,
      onClick: goBack,
    };

    items = options.map((option): Item => ({
      id: option.id,
      'data-test-id': TEST_IDS.modelSheetItem(`${level}-${option.id}`),
      content: {
        'data-test-id': TEST_IDS.modelSheetItemContent(`${level}-${option.id}`),
        label: option.label,
      },
      beforeContent: option.icon,
      onClick: () => selectOption(option.id),
    }));

    if (pinBack) pinTop = [back];
    else items.unshift(back);

    if (options.length === 0) {
      items.push({
        'data-test-id': TEST_IDS.modelSheetItem('empty'),
        content: { 'data-test-id': TEST_IDS.modelSheetItemContent('empty'), label: t('nothingFound') },
        inactive: true,
      });
    }
  }

  return (
    <BottomSheet
      {...rest}
      open={open}
      onClose={onClose}
      aria-label={ariaLabel ?? t('modelSheet')}
      data-test-id={dataTestId}
      bodyPadding={false}
      content={
        <div className={styles.content}>
          <List
            key={level}
            ref={listRef}
            data-test-id={TEST_IDS.modelSheetList}
            className={styles.list}
            size={SIZE.L}
            items={items}
            pinTop={pinTop}
            selection={level === LEVEL.Overview ? undefined : { mode: MODE.Single, value: selectedId }}
          />
        </div>
      }
    />
  );
}
