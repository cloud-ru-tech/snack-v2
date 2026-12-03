import { defineLocale, defineMessages } from '@ds/locale';

const AI_FEEDBACK_MESSAGES = defineMessages({
  'en-GB': {
    dislike: {
      tooltip: 'Bad answer',
      title: "Tell us what you didn't like",
      commentPlaceholder: 'Comment',
      submit: 'Send',
      errorTitle: "Couldn't send the feedback",
      errorDescription: 'Try again',
      support: 'Support',
    },
  },
  'ru-RU': {
    dislike: {
      tooltip: 'Плохой ответ',
      title: 'Расскажите, что не понравилось',
      commentPlaceholder: 'Комментарий',
      submit: 'Отправить',
      errorTitle: 'Не удалось отправить отзыв',
      errorDescription: 'Попробуйте еще раз',
      support: 'В поддержку',
    },
  },
});

export type AiFeedbackMessages = (typeof AI_FEEDBACK_MESSAGES)['en-GB'];

export const aiFeedbackLocale = defineLocale('@ds/ai-feedback', AI_FEEDBACK_MESSAGES);
