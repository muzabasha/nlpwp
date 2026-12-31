import type { TopicActivity } from '@/types/nlp';
import { unit1ActivitiesPart1 } from './unit-1-activities-part1';
import { unit1ActivitiesPart2 } from './unit-1-activities-part2';

export const unit1ActivitiesByTopicId: Record<string, TopicActivity[]> = {
  ...unit1ActivitiesPart1,
  ...unit1ActivitiesPart2,
};
