import {
  ApiReferenceEntry,
  ModuleMeta,
  ProgramMeta,
  QuizQuestion,
  SlideItem,
} from '../types/content';
import { MODULES } from './modulesMeta';
import { DEFAULT_PROGRAM_ID, PROGRAMS, getProgramById } from './programs';
import { M1_SLIDES } from './modules/m1-overview';
import { M2_SLIDES } from './modules/m2-jsp-reading';
import { M3_SLIDES } from './modules/m3-kernel-api';
import { M4_SLIDES } from './modules/m4-fragment';
import { M5_SLIDES } from './modules/m5-dynamic-include';
import { M6_SLIDES } from './modules/m6-custom-jsp-bag';
import { M7_SLIDES } from './modules/m7-debugging';
import { M8_SLIDES } from './modules/m8-architecture';
import { U1_SLIDES } from './modules/u1-upgrade-strategy';
import { U2_SLIDES } from './modules/u2-fragment-host-migration';
import { U3_SLIDES } from './modules/u3-three-way-jsp-lab';
import { U4_SLIDES } from './modules/u4-upgrade-verification';
import { Q1_QUESTIONS } from './quizzes/q1-overview';
import { Q2_QUESTIONS } from './quizzes/q2-jsp-reading';
import { Q3_QUESTIONS } from './quizzes/q3-kernel-api';
import { Q4_QUESTIONS } from './quizzes/q4-fragment';
import { Q5_QUESTIONS } from './quizzes/q5-dynamic-include';
import { Q6_QUESTIONS } from './quizzes/q6-custom-jsp-bag';
import { Q7_QUESTIONS } from './quizzes/q7-debugging';
import { Q8_QUESTIONS } from './quizzes/q8-architecture';
import { QU1_QUESTIONS } from './quizzes/qu1-upgrade-strategy';
import { QU2_QUESTIONS } from './quizzes/qu2-fragment-host-migration';
import { QU3_QUESTIONS } from './quizzes/qu3-three-way-jsp-lab';
import { QU4_QUESTIONS } from './quizzes/qu4-upgrade-verification';
import { API_REFERENCE } from './reference/apiReference';

export { MODULES } from './modulesMeta';
export { DEFAULT_PROGRAM_ID, PROGRAMS, getProgramById } from './programs';
export { API_CATEGORY_LABELS, API_REFERENCE } from './reference/apiReference';

export const ALL_SLIDES: SlideItem[] = [
  ...M1_SLIDES,
  ...M2_SLIDES,
  ...M3_SLIDES,
  ...M4_SLIDES,
  ...M5_SLIDES,
  ...M6_SLIDES,
  ...M7_SLIDES,
  ...M8_SLIDES,
  ...U1_SLIDES,
  ...U2_SLIDES,
  ...U3_SLIDES,
  ...U4_SLIDES,
];

export const ALL_QUESTIONS: QuizQuestion[] = [
  ...Q1_QUESTIONS,
  ...Q2_QUESTIONS,
  ...Q3_QUESTIONS,
  ...Q4_QUESTIONS,
  ...Q5_QUESTIONS,
  ...Q6_QUESTIONS,
  ...Q7_QUESTIONS,
  ...Q8_QUESTIONS,
  ...QU1_QUESTIONS,
  ...QU2_QUESTIONS,
  ...QU3_QUESTIONS,
  ...QU4_QUESTIONS,
];

export function getModuleById(id: string): ModuleMeta | undefined {
  return MODULES.find((moduleItem) => moduleItem.id === id);
}

export function getSlidesByModule(moduleId: string): SlideItem[] {
  return ALL_SLIDES.filter((slide) => slide.moduleId === moduleId);
}

export function getQuestionsByModule(moduleId: string): QuizQuestion[] {
  return ALL_QUESTIONS.filter((question) => question.moduleId === moduleId);
}

export function getApiRefById(id: string): ApiReferenceEntry | undefined {
  return API_REFERENCE.find((entry) => entry.id === id);
}

export function resolveProgram(programId?: string): ProgramMeta {
  return (
    (programId ? getProgramById(programId) : undefined) ??
    getProgramById(DEFAULT_PROGRAM_ID) ??
    PROGRAMS[0]
  );
}

export function getModulesByProgram(programId: string): ModuleMeta[] {
  const program = resolveProgram(programId);
  return program.moduleIds
    .map((id) => getModuleById(id))
    .filter((mod): mod is ModuleMeta => Boolean(mod));
}

export function getSlidesByProgram(programId: string): SlideItem[] {
  const program = resolveProgram(programId);
  const idSet = new Set(program.moduleIds);
  return ALL_SLIDES.filter((slide) => idSet.has(slide.moduleId));
}

export function getQuestionsByProgram(programId: string): QuizQuestion[] {
  const program = resolveProgram(programId);
  const idSet = new Set(program.moduleIds);
  return ALL_QUESTIONS.filter((question) => idSet.has(question.moduleId));
}
