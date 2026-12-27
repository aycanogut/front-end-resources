import type { Resource } from './schema';

export const TYPE_LABELS: Record<Resource['type'], string> = {
  docs: 'Docs',
  article: 'Article',
  book: 'Book',
  course: 'Course',
  practice: 'Practice',
  tool: 'Tool',
  library: 'Library',
  reference: 'Reference',
  video: 'Video',
  newsletter: 'Newsletter',
  podcast: 'Podcast',
  blog: 'Blog',
  community: 'Community',
};

export const LEVEL_LABELS: Record<Resource['level'], string> = {
  all: 'All levels',
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export const PRICE_LABELS: Record<Resource['price'], string> = {
  free: 'Free',
  freemium: 'Free and paid',
  paid: 'Paid',
};
