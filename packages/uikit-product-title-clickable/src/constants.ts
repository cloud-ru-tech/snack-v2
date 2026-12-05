const PREFIX = 'title-clickable';

export const TEST_IDS = {
  simpleTitleTruncateString: 'simple-title-truncate-string',
  userTitleNameTruncateString: 'user-title-name-truncate-string',
  userTitleSubtitleTruncateString: 'user-title-subtitle-truncate-string',
  root: PREFIX,
  content: `${PREFIX}__content`,
  chevron: `${PREFIX}__chevron`,
  icon: `${PREFIX}__icon`,
  title: `${PREFIX}__title`,
  avatar: `${PREFIX}__avatar`,
  avatarLabel: `${PREFIX}__avatar-label`,
  avatarSubtitle: `${PREFIX}__avatar-subtitle`,
} as const;
