import type { CommentRecord } from '../types/comment';

export const initialComments: CommentRecord[] = [
  {
    id: '1',
    text: 'Отличный товар, доставка пришла на день раньше, качество на высоте!',
    sentiment: 'positive',
    confidence: 0.96,
    createdAt: '2026-11-28 14:20',
  },
  {
    id: '2',
    text: 'Ужасный сервис. Поддержка не отвечает уже три дня, деньги не вернули.',
    sentiment: 'negative',
    confidence: 0.94,
    createdAt: '2026-11-28 16:05',
  },
  {
    id: '3',
    text: 'Очень удобное приложение, интерфейс понятный, всё работает быстро.',
    sentiment: 'positive',
    confidence: 0.91,
    createdAt: '2026-11-29 10:12',
  },
  {
    id: '4',
    text: 'Прислали не тот размер, упаковка была порвана. Больше заказывать не буду.',
    sentiment: 'negative',
    confidence: 0.98,
    createdAt: '2026-11-29 12:45',
  },
];

// Простая демо-функция классификации до подключения backend
export function mockClassifyText(text: string): { sentiment: 'positive' | 'negative'; confidence: number } {
  const lower = text.toLowerCase();
  const negativeWords = ['плох', 'ужас', 'не работает', 'брак', 'обман', 'отврат', 'долго', 'проблем', 'разочар'];
  const isNegative = negativeWords.some((word) => lower.includes(word));

  return {
    sentiment: isNegative ? 'negative' : 'positive',
    confidence: Number((0.82 + Math.random() * 0.16).toFixed(2)),
  };
}