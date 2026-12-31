import type { HotsScenarioQuestion } from '@/types/nlp';
import { hotsUnit1And2 } from './hots-unit-1-2';
import { hotsUnit3And4 } from './hots-unit-3-4';

export const hotsScenarioQuestions: HotsScenarioQuestion[] = [
  ...hotsUnit1And2,
  ...hotsUnit3And4,
];
