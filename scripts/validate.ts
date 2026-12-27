import { readdirSync } from 'node:fs';
import { allResources, archive, getResource, guides, topics } from '../lib/resources.ts';

const errors: string[] = [];

const normalize = (url: string) =>
  url
    .replace(/^https:\/\/(www\.)?/, '')
    .replace(/\/$/, '')
    .toLowerCase();

function findDuplicates(label: string, values: string[]) {
  const duplicates = values.filter((value, index) => values.indexOf(value) !== index);
  duplicates.forEach(value => errors.push(`Duplicate ${label}: ${value}`));
}

findDuplicates(
  'URL',
  allResources.map(resource => normalize(resource.url))
);
findDuplicates(
  'name',
  allResources.map(resource => resource.name.toLowerCase())
);
findDuplicates(
  'guide',
  guides.map(guide => guide.slug)
);

const referencedNames = [
  ...guides.flatMap(guide => [guide.pick, ...guide.alternatives.map(alternative => alternative.name)]),
  ...archive.map(item => item.replacement),
];

for (const name of referencedNames) {
  try {
    getResource(name);
  } catch (error) {
    errors.push((error as Error).message);
  }
}

for (const topic of topics) {
  const names = topic.resources.map(resource => resource.name);

  for (const { name, compareWith = [] } of topic.resources) {
    for (const other of compareWith) {
      if (other === name || !names.includes(other)) errors.push(`${name}: "${other}" in compareWith must be another resource in ${topic.slug}`);
    }
  }
}

for (const file of readdirSync(new URL('../content/resources', import.meta.url))) {
  if (!topics.some(topic => `${topic.slug}.json` === file)) errors.push(`${file} is not registered in lib/resources.ts`);
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`${allResources.length} resources in ${topics.length} topics are valid.`);
