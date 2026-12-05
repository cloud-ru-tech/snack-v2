import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { SECTION_TITLE_TYPE, SectionTitle, SectionTitleProps } from '@ds/site-section-title';
import { getThemeClassnames, mergeAppearance, PLATFORM, useThemeAppearance } from '@ds/theme';
import { extractSupportProps } from '@ds/utils';

import { MEDIA_POSITION, TEST_IDS } from '../../constants';
import { CONTENT_TYPE, MediaContent, SectionContentLayout } from '../../helperComponents';
import { SectionBasic } from '../SectionBasic';
import { SectionContentBaseProps, SectionContentButtonProps, SectionContentMediaProps } from '../shared';

export type SectionContentProps = SectionContentBaseProps &
  SectionContentMediaProps &
  SectionContentButtonProps &
  Pick<SectionTitleProps, 'title' | 'description' | 'titleTag'>;

/**
 * Секция «текст + медиа» (Figma `sectionContent`, `type=titleDescription`): заголовок, описание и кнопка рядом
 * с медиа. Заголовок — в колонке рядом с медиа, отдельной шапки над секцией нет.
 */
export function SectionContent({
  container,
  background,
  containerBackground,
  id,
  className,
  title,
  description,
  titleTag,
  media,
  onPlay,
  onError,
  mediaPosition = MEDIA_POSITION.Left,
  button,
  ...rest
}: SectionContentProps) {
  const { layoutType } = useAdaptiveLayout();
  const { appearance } = useThemeAppearance();
  const sectionTheme = mergeAppearance(appearance, background?.theme ?? {});
  const contentTheme = mergeAppearance(sectionTheme, containerBackground?.theme ?? {});
  const titleClassName =
    layoutType === LAYOUT_TYPE.Tablet
      ? getThemeClassnames({ ...contentTheme, platform: PLATFORM.WebMobile })
      : undefined;

  return (
    <SectionBasic
      id={id}
      container={container}
      background={background}
      containerBackground={containerBackground}
      className={className}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.sectionContent}
    >
      <SectionContentLayout
        type={CONTENT_TYPE.TitleDescription}
        mediaPosition={mediaPosition}
        media={<MediaContent media={media} onPlay={onPlay} onError={onError} />}
        button={button}
      >
        {(title || description) && (
          <SectionTitle
            type={SECTION_TITLE_TYPE.Small}
            title={title}
            description={description}
            titleTag={titleTag}
            className={titleClassName}
            data-test-id={TEST_IDS.sectionTitle}
          />
        )}
      </SectionContentLayout>
    </SectionBasic>
  );
}
