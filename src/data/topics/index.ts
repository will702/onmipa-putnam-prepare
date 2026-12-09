import { LINEAR_ALGEBRA_MODULE } from './linearAlgebra';
import { REAL_ANALYSIS_MODULE } from './realAnalysis';
import { ABSTRACT_ALGEBRA_MODULE } from './abstractAlgebra';
import { COMPLEX_ANALYSIS_MODULE } from './complexAnalysis';
import { COMBINATORICS_MODULE } from './combinatorics';
import type { TopicId, TopicModule, WorkedProblem } from '../../types';

export const TOPIC_MODULES: TopicModule[] = [
  LINEAR_ALGEBRA_MODULE,
  REAL_ANALYSIS_MODULE,
  ABSTRACT_ALGEBRA_MODULE,
  COMPLEX_ANALYSIS_MODULE,
  COMBINATORICS_MODULE,
];

export const TOPIC_BY_ID: Record<TopicId, TopicModule> = {
  'linear-algebra': LINEAR_ALGEBRA_MODULE,
  'real-analysis': REAL_ANALYSIS_MODULE,
  'abstract-algebra': ABSTRACT_ALGEBRA_MODULE,
  'complex-analysis': COMPLEX_ANALYSIS_MODULE,
  combinatorics: COMBINATORICS_MODULE,
};

export const ALL_WORKED_PROBLEMS: WorkedProblem[] = TOPIC_MODULES.flatMap((m) => m.problems);
