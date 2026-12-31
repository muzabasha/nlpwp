import type { OpenEndedProject } from '@/types/nlp';
import { projectsPart1 } from './projects-1-30';
import { projectsPart2 } from './projects-31-60';

export const openEndedProjects: OpenEndedProject[] = [
  ...projectsPart1,
  ...projectsPart2,
].sort((a, b) => a.number - b.number);
