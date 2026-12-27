import { z } from 'zod';

export const RESOURCE_TYPES = [
  'docs',
  'article',
  'book',
  'course',
  'practice',
  'tool',
  'library',
  'reference',
  'video',
  'newsletter',
  'podcast',
  'blog',
  'community',
] as const;
export const LEVELS = ['all', 'beginner', 'intermediate', 'advanced'] as const;
export const PRICES = ['free', 'freemium', 'paid'] as const;

const SHORTENERS = ['bit.ly', 't.co', 'tinyurl.com', 'goo.gl', 'ow.ly', 'rebrand.ly'];
const TRACKING_PARAMS = /^(utm_|ref$|referrer$|aff|fbclid$|gclid$|via$)/i;

const cleanUrl = z.url({ protocol: /^https$/ }).superRefine((value, ctx) => {
  const url = new URL(value);

  if (SHORTENERS.includes(url.hostname)) {
    ctx.addIssue({ code: 'custom', message: 'Shortened links are not allowed' });
  }

  if ([...url.searchParams.keys()].some(key => TRACKING_PARAMS.test(key))) {
    ctx.addIssue({ code: 'custom', message: 'Remove tracking or referral parameters' });
  }
});

export const resourceSchema = z.strictObject({
  name: z.string().trim().min(2).max(60),
  url: cleanUrl,
  description: z.string().trim().min(20).max(160).endsWith('.'),
  chooseWhen: z.string().trim().min(20).max(160).endsWith('.').optional(),
  compareWith: z.array(z.string()).min(1).max(3).optional(),
  type: z.enum(RESOURCE_TYPES),
  level: z.enum(LEVELS),
  price: z.enum(PRICES),
  addedAt: z.iso.date(),
  checkedAt: z.iso.date().optional(),
  pick: z.boolean().optional(),
});

export const topicSchema = z.strictObject({
  title: z.string().min(2),
  description: z.string().min(10).max(160),
  groups: z.array(z.strictObject({ title: z.string().min(2), resources: z.array(resourceSchema).min(1) })).min(1),
});

export const guidesSchema = z.array(
  z.strictObject({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    question: z.string().endsWith('?'),
    pick: z.string(),
    why: z.string().min(20),
    alternatives: z.array(z.strictObject({ name: z.string(), when: z.string().min(10) })).length(2),
  })
);

export const archiveSchema = z.array(
  z.strictObject({
    name: z.string(),
    reason: z.string().min(20),
    source: cleanUrl,
    replacement: z.string(),
  })
);

export type Resource = z.infer<typeof resourceSchema>;
