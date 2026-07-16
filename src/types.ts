import type { IconName } from './components/Icon';

export type IntentId = 'pair' | 'friends' | 'open';

export type Intent = {
  id: IntentId;
  title: string;
  note: string;
  icon: IconName;
};

export type InterviewQuestion = {
  id: string;
  prompt: string;
  answers: string[];
};

export type Profile = {
  id: string;
  name: string;
  age: number;
  distance: string;
  intent: string;
  bio: string;
  tags: string[];
  why: string;
  signals: string[];
};
