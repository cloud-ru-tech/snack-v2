import { ItemContent, ItemId, ItemProps } from '@ds/list';
import { ReactNode } from 'react';

import { CHIP_CHOICE_TEST_IDS } from '../../../constants';
import { BaseOption, ContentRenderProps, FilterOption } from '../types';
import { isAccordionOption, isGroupOption, isGroupSelectOption, isNextListOption } from './typeGuards';

export function transformOptionsToItems<T extends ContentRenderProps = ContentRenderProps>(
  options: FilterOption<T>[],
  contentRender?: (option: { label: ItemId; value?: ItemId; contentRenderProps?: T; disabled?: boolean }) => ReactNode,
): ItemProps[] {
  return options.map(option => {
    if (isAccordionOption<T>(option) || isNextListOption<T>(option)) {
      const { label, options, id, contentRenderProps, disabled, ...rest } = option;

      return {
        ...rest,
        disabled,
        id,
        content: contentRender ? (
          contentRender({ label, contentRenderProps, disabled })
        ) : (
          <ItemContent
            data-test-id={CHIP_CHOICE_TEST_IDS.optionContent(option['data-test-id'] ?? CHIP_CHOICE_TEST_IDS.label)}
            label={label}
            {...contentRenderProps}
            disabled={disabled}
          />
        ),
        items: transformOptionsToItems<T>(options, contentRender),
      };
    }

    if (isGroupSelectOption<T>(option)) {
      const { options, ...rest } = option;

      return {
        ...rest,
        items: transformOptionsToItems<T>(options, contentRender),
      };
    }

    if (isGroupOption(option)) {
      const { options, ...rest } = option;

      return {
        ...rest,
        items: transformOptionsToItems(options, contentRender),
      };
    }

    const { label, value, contentRenderProps, disabled, ...rest } = option as BaseOption<T>;

    return {
      ...rest,
      disabled,
      id: value,
      content: contentRender ? (
        contentRender({ label, contentRenderProps, disabled, value })
      ) : (
        <ItemContent
          data-test-id={CHIP_CHOICE_TEST_IDS.optionContent(option['data-test-id'] ?? CHIP_CHOICE_TEST_IDS.label)}
          label={label}
          {...contentRenderProps}
          disabled={disabled}
        />
      ),
    };
  });
}
