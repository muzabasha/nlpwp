import type { TopicContent } from "@/types/nlp";
import { unit3Module1Topics } from "./unit-3-m1";
import { unit3Module2Topics } from "./unit-3-m2";

export const unit3Topics: TopicContent[] = [
  ...unit3Module1Topics,
  ...unit3Module2Topics,
];
