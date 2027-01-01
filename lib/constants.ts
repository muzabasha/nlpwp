export const GITHUB_REPO_OWNER = "muzabasha";
export const GITHUB_REPO_NAME = "nlpwp";
export const GITHUB_BRANCH = "main";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`;

export function getColabUrl(notebookFilename: string): string {
  const clean = notebookFilename.replace(/^\/+/, "");
  return `https://colab.research.google.com/github/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/blob/${GITHUB_BRANCH}/notebooks/${clean}`;
}

export function getNotebookDownloadPath(notebookFilename: string): string {
  const clean = notebookFilename.replace(/^\/+/, "");
  return `/notebooks/${clean}`;
}

export function getGithubNotebookUrl(notebookFilename: string): string {
  const clean = notebookFilename.replace(/^\/+/, "");
  return `${GITHUB_REPO_URL}/blob/${GITHUB_BRANCH}/notebooks/${clean}`;
}

export const COURSE_CODE = "B24EA0602";
export const LAB_COURSE_CODE = "B24EA0604";
export const COURSE_TITLE = "Natural Language Processing";
export const LAB_COURSE_TITLE = "Natural Language Processing Lab";
export const PLATFORM_NAME = "NLP Experiential Learning Platform";

export const STORAGE_KEY = "nlp_b24ea0602_learning_progress_v1";

export const TOTAL_TOPICS_BY_UNIT = {
  "unit-1": 13,
  "unit-2": 10,
  "unit-3": 17,
  "unit-4": 13,
} as const;

export const TOTAL_TOPICS = 53;
export const TOTAL_EXPERIMENTS = 10;

export const BLOOM_BADGE_STYLES: Record<string, string> = {
  Remember: "bg-slate-100 text-slate-700 border-slate-200",
  Understand: "bg-sky-50 text-sky-800 border-sky-200",
  Apply: "bg-teal-50 text-teal-800 border-teal-200",
  Analyze: "bg-indigo-50 text-indigo-800 border-indigo-200",
  Evaluate: "bg-amber-50 text-amber-800 border-amber-200",
  Create: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export const CO_BADGE_STYLES: Record<string, string> = {
  CO1: "bg-blue-50 text-blue-900 border-blue-200",
  CO2: "bg-cyan-50 text-cyan-900 border-cyan-200",
  CO3: "bg-teal-50 text-teal-900 border-teal-200",
  CO4: "bg-indigo-50 text-indigo-900 border-indigo-200",
  CO5: "bg-violet-50 text-violet-900 border-violet-200",
  CO6: "bg-slate-100 text-slate-900 border-slate-300",
};
