import { Platform } from 'react-native';

import type { IntentId } from './types';

const baseUrl = process.env.EXPO_PUBLIC_API_URL ?? (Platform.OS === 'web' ? '/api' : 'http://localhost:8080/api');

async function request(path: string, method = 'GET', body?: unknown) {
  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result?.error?.message ?? 'Love OS API недоступен.');
  return result;
}

export const api = {
  health: () => request('/health'),
  session: () => request('/session/demo'),
  setIntent: (intent: IntentId) => request('/profile/intent', 'PUT', { intent }),
  answer: (questionId: string, answer: string) => request('/interview/answer', 'POST', { questionId, answer }),
  confirmSummary: () => request('/profile/summary/confirm', 'POST'),
  recommendation: () => request('/recommendations/current'),
  showInterest: () => request('/matches/demo/interest', 'POST'),
  shareConsent: () => request('/matches/demo/share-consent', 'POST', { fields: ['intent', 'pace', 'relocation_question'] }),
  sendMessage: (text: string) => request('/matches/demo/messages', 'POST', { text }),
  proposeDate: () => request('/date-proposals/demo', 'POST'),
  confirmDate: () => request('/date-proposals/demo/confirm', 'POST'),
  feedback: (rating: number, safety: 'yes' | 'unsure' | 'help') => request('/date-proposals/demo/feedback', 'POST', { rating, safety }),
};
