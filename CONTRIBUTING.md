# Contributing

This is a curated collection. Most suggestions are declined, including good ones, because a focused list is more useful.

## Suggest a resource

Open a [resource suggestion](https://github.com/aycanogut/front-end-resources/issues/new?template=suggest-resource.yml). Please do not open a pull request that adds a link. The maintainer adds accepted resources.

### What gets accepted

A resource must meet all of these:

1. It solves a real problem in front-end work.
2. It is better than, or clearly different from, what is already listed. You can explain the difference in one sentence.
3. It has been public for at least six months.
4. People who did not make it use or recommend it, and you can link to evidence.
5. It works, is maintained or still accurate, and shows its value before asking for a sign-up or payment.

### What gets declined

- Your own product without a clear disclosure. Self-made resources are allowed, but they must meet every rule above.
- General file converters, "1,000+ free tools" sites and AI image, video or logo generators.
- Pages made mainly for search traffic, affiliate pages and link exchanges.
- Shortened links and links with tracking or referral parameters.
- Pirated books and courses.
- Tools that already appear in the [archive](https://fe-resources.vercel.app/archive).

Suggestions that ignore these rules are closed without discussion.

## Report a problem

Found a dead link, an outdated tool or a wrong description? Open a [problem report](https://github.com/aycanogut/front-end-resources/issues/new?template=report-resource.yml).

## Entry format

Resources live in `content/resources/<topic>.json`:

```json
{
  "name": "Vitest",
  "url": "https://vitest.dev/",
  "description": "A fast test runner that shares your Vite config and has a Jest-compatible API.",
  "type": "tool",
  "level": "all",
  "price": "free",
  "addedAt": "2026-12-26",
  "checkedAt": "2026-12-26"
}
```

- `description` says what the resource is good for, in 20 to 160 characters. No slogans, and no numbers that go out of date.
- `chooseWhen` (optional) finishes the sentence "Choose it when…".
- `compareWith` (optional) lists the names of alternatives in the same topic.
- `price` is `freemium` when useful parts need payment.
- `pick` marks an editor's pick. Use it at most once per group.
- Allowed values for `type`, `level` and `price` are in `lib/schema.ts`.

When a tool becomes outdated, remove it from its topic and add it to `content/archive.json` with a source and a replacement.

Run these before you commit:

```bash
pnpm fetch-icons
pnpm validate
pnpm check-links
```
