import { Button } from '@ds/button';
import { LinkSVG, ShareSVG, TelegramSVG, VkSVG } from '@ds/icons/interface/product';
import { Droplist, isContentItem } from '@ds/list';
import { toaster } from '@ds/toaster';
import { copyToClipboard, isBrowser } from '@ds/utils';
import { useState } from 'react';

import { siteHeroLocale } from '../../../../../../locale';
import { WEBINAR_TEST_IDS } from '../../../../constants';
import { formatTimestamp } from '../../../../utils';
import styles from '../../styles.module.scss';

export type WebinarShareOptions = {
  shareUrl?: string;
  getShareTime?(): number | undefined;
};

type WebinarShareProps = WebinarShareOptions & {
  compact: boolean;
  mobile: boolean;
  testId: string;
};

const SHARE_ENDPOINTS = {
  telegram: 'https://telegram.me/share/url',
  vk: 'https://vk.com/share.php',
};

export function WebinarShare(props: WebinarShareProps) {
  const { compact, mobile, testId, shareUrl, getShareTime } = props;
  const { t } = siteHeroLocale.useTranslations();
  const [open, setOpen] = useState(false);

  async function share(destination: keyof typeof SHARE_ENDPOINTS | 'copy') {
    const currentUrl = isBrowser() ? window.location.href : undefined;

    if (!currentUrl) {
      return;
    }

    try {
      const url = new URL(shareUrl ?? currentUrl, currentUrl);

      const position = getShareTime?.();
      const seconds = Math.floor(position ?? 0);
      const withTime = Number.isFinite(seconds) && seconds > 0;

      if (withTime) {
        url.searchParams.set('t', String(seconds));
      } else if (position !== undefined) {
        url.searchParams.delete('t');
      }

      if (destination !== 'copy') {
        const endpoint = new URL(SHARE_ENDPOINTS[destination]);
        endpoint.searchParams.set('url', url.href);
        window.open(endpoint.href, '_blank', 'noopener,noreferrer');
        return;
      }

      if (await copyToClipboard(url.href)) {
        toaster.userAction.success({
          'data-test-id': WEBINAR_TEST_IDS.shareToast,
          label: withTime ? t('timedLinkCopied', { time: formatTimestamp(seconds) }) : t('linkCopied'),
        });
        return;
      }
    } catch {
      // При некорректном URL или отказе браузера показываем сообщение выбранного действия.
    }

    toaster.userAction.error({
      'data-test-id': WEBINAR_TEST_IDS.shareToast,
      label: t(destination === 'copy' ? 'linkCopyError' : 'shareError'),
    });
  }

  return (
    <Droplist
      data-test-id={`${testId}__menu`}
      label={t('share')}
      aria-label={t('share')}
      open={open}
      onOpenChange={setOpen}
      contentRender={({ content }) =>
        isContentItem(content) ? <span className={styles.shareLabel}>{content.label}</span> : undefined
      }
      closeDroplistOnItemClick
      items={[
        {
          id: 'telegram',
          'data-test-id': `${testId}__telegram`,
          content: 'Telegram',
          beforeContent: <TelegramSVG />,
          onClick: () => share('telegram'),
        },
        {
          id: 'vk',
          'data-test-id': `${testId}__vk`,
          content: 'VK',
          beforeContent: <VkSVG />,
          onClick: () => share('vk'),
        },
        {
          id: 'copy',
          'data-test-id': `${testId}__copy`,
          content: t('copyLink'),
          beforeContent: <LinkSVG />,
          onClick: () => share('copy'),
        },
      ]}
    >
      <Button
        data-test-id={testId}
        appearance='neutral'
        view='function'
        size='m'
        minWidth={compact}
        icon={<ShareSVG />}
        label={compact ? undefined : t('share')}
        aria-label={t('share')}
        aria-haspopup={mobile ? 'dialog' : 'menu'}
        aria-expanded={open}
      />
    </Droplist>
  );
}
