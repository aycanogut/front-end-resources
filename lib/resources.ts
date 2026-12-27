import archiveData from '../content/archive.json' with { type: 'json' };
import guidesData from '../content/guides.json' with { type: 'json' };
import iconFiles from '../content/icons.json' with { type: 'json' };
import accessibility from '../content/resources/accessibility.json' with { type: 'json' };
import ai from '../content/resources/ai.json' with { type: 'json' };
import career from '../content/resources/career.json' with { type: 'json' };
import community from '../content/resources/community.json' with { type: 'json' };
import design from '../content/resources/design.json' with { type: 'json' };
import frameworks from '../content/resources/frameworks.json' with { type: 'json' };
import fundamentals from '../content/resources/fundamentals.json' with { type: 'json' };
import performance from '../content/resources/performance.json' with { type: 'json' };
import security from '../content/resources/security.json' with { type: 'json' };
import styling from '../content/resources/styling.json' with { type: 'json' };
import testing from '../content/resources/testing.json' with { type: 'json' };
import tooling from '../content/resources/tooling.json' with { type: 'json' };
import { archiveSchema, guidesSchema, topicSchema, type Resource } from './schema.ts';

const topicFiles = {
  fundamentals,
  styling,
  frameworks,
  testing,
  performance,
  security,
  accessibility,
  tooling,
  ai,
  design,
  career,
  community,
};

export type TopicSlug = keyof typeof topicFiles;
export type ListedResource = Resource & {
  topic: TopicSlug;
  topicTitle: string;
  group: string;
  guide?: { slug: string; question: string };
  icon?: string;
};

const RECENT_DAYS = 180;
const DAY_MS = 86_400_000;
const iconPaths = new Map((iconFiles as string[]).map(file => [file.replace(/\.(png|jpg)$/, ''), `/icons/${file}`]));

export const guides = guidesSchema.parse(guidesData);

function findGuide(name: string) {
  const guide = guides.find(item => item.pick === name) ?? guides.find(item => item.alternatives.some(alternative => alternative.name === name));
  return guide && { slug: guide.slug, question: guide.question };
}

export const topics = (Object.keys(topicFiles) as TopicSlug[]).map(slug => {
  const { title, description, groups } = topicSchema.parse(topicFiles[slug]);
  const resources: ListedResource[] = groups.flatMap(group =>
    group.resources.map(resource => ({
      ...resource,
      topic: slug,
      topicTitle: title,
      group: group.title,
      guide: findGuide(resource.name),
      icon: iconPaths.get(new URL(resource.url).hostname),
    }))
  );

  return { slug, title, description, resources };
});

export const allResources = topics.flatMap(topic => topic.resources);

const newestFirst = allResources.toSorted((a, b) => b.addedAt.localeCompare(a.addedAt));
const recentLimit = Date.parse(newestFirst[0].addedAt) - RECENT_DAYS * DAY_MS;
export const recentResources = newestFirst.filter(resource => Date.parse(resource.addedAt) >= recentLimit);

export const archive = archiveSchema.parse(archiveData);

export function getTopic(slug: string) {
  return topics.find(topic => topic.slug === slug);
}

export function getResource(name: string) {
  const resource = allResources.find(item => item.name === name);
  if (!resource) throw new Error(`Unknown resource: "${name}"`);

  return resource;
}
