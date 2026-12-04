import { RoadmapTopic } from '../models/roadmap.model';
import { ADVANCED_TOPICS } from './advanced-topics.data';
import { CORE_TOPICS } from './core-topics.data';
import { PLATFORM_TOPICS } from './platform-topics.data';

export const ALL_ROADMAP_TOPICS: RoadmapTopic[] = [
  ...CORE_TOPICS,
  ...PLATFORM_TOPICS,
  ...ADVANCED_TOPICS,
];

export function findTopicById(id: string): RoadmapTopic | undefined {
  return ALL_ROADMAP_TOPICS.find((t) => t.id === id);
}
