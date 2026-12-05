export type LearningStatus =
  | 'not-started'
  | 'reading'
  | 'practicing'
  | 'completed'
  | 'can-explain';

export type DifficultyLevel = 'core' | 'intermediate' | 'advanced' | 'optional';

export interface RoadmapSubtopic {
  id: string;
  label: string;
  tip: string;
}

export interface RoadmapNode {
  id: string;
  title: string;
  category?: string;
   route?: string;
  labRoute?: string;
  level: DifficultyLevel;
  defaultStatus?: LearningStatus;
  tooltip: string;
  children?: RoadmapSubtopic[];
  subtopics?: RoadmapSubtopic[];
  deepContent?: unknown;
}

export type RoadmapTopic = RoadmapNode;

export interface ApiItem {
  name: string;
  purpose: string;
  whenToUse: string;
  example: string;
}

export interface TradeOffItem {
  comparison: string;
  useA: string;
  useB: string;
}

export interface TopicDeepContent {
  topicId: string;
  title: string;
  versionNote: string;
  problem: string;
  mentalModel: string;
  behindTheScenes: string;
  coreApis: ApiItem[];
  practicalScenario: string;
  connections: string[];
  commonMistakes: string[];
  tradeOffs: TradeOffItem[];
  practice: {
    guided: string;
    independent: string;
    debuggingChallenge: string;
    explainIt: string[];
  };
  references: { label: string; url: string }[];
}
