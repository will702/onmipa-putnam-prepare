export type TopicId =
  | 'linear-algebra'
  | 'real-analysis'
  | 'abstract-algebra'
  | 'complex-analysis'
  | 'combinatorics';

export type DifficultyTier = 1 | 2 | 3;

export type ProblemStatus = 'unsolved' | 'solved' | 'revisit';

export type NavTab =
  | 'overview'
  | 'roadmap'
  | 'topics'
  | 'sources'
  | 'toolkit'
  | 'practice';

export interface SyllabusItem {
  id: string;
  en: string;
  idLabel: string;
  priority: 'high' | 'medium';
}

export interface TheoremCard {
  title: string;
  formula: string;
  note: string;
}

export interface TrapCard {
  title: string;
  misconception: string;
  counterexample: string;
}

export interface WorkedProblem {
  id: string;
  topicId: TopicId;
  title: string;
  titleId: string;
  tier: DifficultyTier;
  sourceTag: string;
  tags: string[];
  statement: string;
  hint: string;
  solution: string;
  takeaway: string;
}

export interface TopicModule {
  id: TopicId;
  nameEn: string;
  nameId: string;
  examWeight: string;
  description: string;
  syllabus: SyllabusItem[];
  theorems: TheoremCard[];
  traps: TrapCard[];
  problems: WorkedProblem[];
  nextPractice: { label: string; detail: string }[];
}

export interface CompetitionRow {
  name: string;
  tierLabel: string;
  difficulty: string;
  style: string;
  onmipaRelevance: string;
}

export interface RoadmapTask {
  id: string;
  text: string;
  topicHint?: TopicId | 'mixed';
}

export interface RoadmapPhase {
  id: string;
  phaseLabel: string;
  dateRange: string;
  title: string;
  titleId: string;
  focusSummary: string;
  milestone: string;
  tasks: RoadmapTask[];
}

export interface PlaybookRule {
  id: string;
  title: string;
  titleId: string;
  summary: string;
  steps: string[];
}

export type SourceCategory = 'websites' | 'textbooks' | 'problem-books' | 'courses-videos';

export interface SourceItem {
  id: string;
  title: string;
  authorOrOrg: string;
  category: SourceCategory;
  tier: DifficultyTier | 'all';
  domains: (TopicId | 'all')[];
  url?: string;
  language: 'EN' | 'ID' | 'EN/ID';
  whyUse: string;
  readSkipGuide: string;
  freeAccess: boolean;
}

export interface TrickItem {
  id: string;
  signal: string;
  technique: string;
  domain: TopicId | 'cross-topic';
  formula: string;
  exampleNote: string;
}

export interface CounterexampleItem {
  id: string;
  domain: TopicId;
  falseClaim: string;
  counterexample: string;
  whyItFails: string;
}

export interface ExternalPracticeItem {
  id: string;
  order: number;
  title: string;
  contest: string;
  tier: DifficultyTier;
  domain: TopicId;
  focus: string;
  url: string;
}

export interface PracticeLogEntry {
  id: string;
  date: string;
  problemTitle: string;
  source: string;
  domain: TopicId;
  minutesSpent: number;
  outcome: 'solved-clean' | 'solved-hint' | 'revisit';
  keyTrick: string;
}
