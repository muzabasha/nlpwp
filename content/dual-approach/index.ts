import type { DualApproachGuide } from "@/types/nlp";
import { dualApproachUnit1 } from "./unit-1";
import { dualApproachUnit2 } from "./unit-2";
import { dualApproachUnit3 } from "./unit-3";
import { dualApproachUnit4 } from "./unit-4";
import { dualApproachLabs } from "./labs";

export const allDualApproaches: DualApproachGuide[] = [
  ...dualApproachUnit1,
  ...dualApproachUnit2,
  ...dualApproachUnit3,
  ...dualApproachUnit4,
  ...dualApproachLabs,
];

const dualApproachByNotebook = new Map<string, DualApproachGuide>(
  allDualApproaches.map((guide) => [guide.notebookFilename, guide])
);

export function getDualApproach(
  notebookFilename: string
): DualApproachGuide | undefined {
  return dualApproachByNotebook.get(notebookFilename);
}
