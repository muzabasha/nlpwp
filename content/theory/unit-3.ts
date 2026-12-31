import type { TopicContent } from "@/types/nlp";
import { unit3Module1Topics } from "./unit-3-m1";
import { unit3Module2Topics } from "./unit-3-m2";
import { unit3ActivitiesByTopicId } from "./unit-3-activities";

const unit3TopicsBase: TopicContent[] = [
  ...unit3Module1Topics,
  ...unit3Module2Topics,
];

export const unit3Topics: TopicContent[] = unit3TopicsBase.map((topic) => ({
  ...topic,
  activities: unit3ActivitiesByTopicId[topic.id] ?? topic.activities,
}));
