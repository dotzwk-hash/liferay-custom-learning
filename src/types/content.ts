export type GuideRole = 'pathos' | 'logos' | 'ethos';

export interface GuideDialogue {
  role: GuideRole;
  line: string;
}

export type ModuleAccent = 'ultramarine' | 'peridot' | 'pink';

export interface ModuleMeta {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  accent: ModuleAccent;
  estimatedMinutes: number;
  objectives: string[];
  trackTag?: string;
}

export interface ProgramMeta {
  id: string;
  badge: string;
  versionRange: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  accent: ModuleAccent;
  moduleIds: string[];
  recommended?: boolean;
  highlights: string[];
}

export type DiagramType =
  | 'comparison'
  | 'pipeline'
  | 'layers'
  | 'venn'
  | 'tree'
  | 'lifecycle'
  | 'matrix'
  | 'pyramid'
  | 'decision'
  | 'annotated-jsp';

export type NodeTone = 'ultramarine' | 'peridot' | 'pink' | 'neutral';

export interface DiagramItem {
  id: string;
  label: string;
  sublabel?: string;
  badge?: string;
  group?: string;
  level?: number;
  tone?: NodeTone;
  detail: string;
  example?: string;
}

export interface AnnotatedJspLine {
  lineNo: number;
  code: string;
  badge?: string;
  tone?: NodeTone;
  apiRefId?: string;
  title?: string;
  explanation?: string;
  linkedFeature?: string;
  caution?: string;
}

export interface CodeSnippet {
  label: string;
  language: 'jsp' | 'java' | 'properties' | 'xml' | 'bash' | 'text';
  code: string;
}

export interface SlideItem {
  id: string;
  moduleId: string;
  title: string;
  subtitle?: string;
  keyTakeaway: string;
  diagramType: DiagramType;
  diagramTitle: string;
  diagramCaption?: string;
  diagramItems: DiagramItem[];
  annotatedJspLines?: AnnotatedJspLine[];
  bulletPoints?: string[];
  codeSnippet?: CodeSnippet;
  dialogues: GuideDialogue[];
  versionNote?: string;
}

export type DifficultyLevel = 'basic' | 'intermediate' | 'advanced';

export interface BaseQuestion {
  id: string;
  moduleId: string;
  prompt: string;
  difficulty: DifficultyLevel;
  explanation: string;
  codeContext?: string;
  relatedRefIds?: string[];
  guideFeedback: {
    pathosOnWrong: string;
    logosLogic: string;
    ethosInsight: string;
  };
}

export interface SingleChoiceQuestion extends BaseQuestion {
  type: 'choice';
  options: { id: string; label: string }[];
  correctOptionId: string;
}

export interface OrderingQuestion extends BaseQuestion {
  type: 'ordering';
  items: { id: string; label: string; hint?: string }[];
  correctOrder: string[];
}

export interface InclusionQuestion extends BaseQuestion {
  type: 'inclusion';
  containers: { id: string; label: string; description?: string; tone?: NodeTone }[];
  tokens: { id: string; label: string; targetContainerId: string }[];
  layout?: 'nested' | 'venn' | 'layers' | 'buckets';
}

export type QuizQuestion =
  | SingleChoiceQuestion
  | OrderingQuestion
  | InclusionQuestion;

export type ApiCategory =
  | 'kernel-util'
  | 'kernel-theme'
  | 'kernel-service'
  | 'kernel-security'
  | 'kernel-portlet'
  | 'taglib';

export interface ApiReferenceEntry {
  id: string;
  category: ApiCategory;
  fqn: string;
  memberName: string;
  signature?: string;
  useCases: string[];
  summary: string;
  linkedFeature: string;
  jspExample: string;
  relatedModuleIds: string[];
  guideTip: GuideDialogue;
  versionNote: string;
}
