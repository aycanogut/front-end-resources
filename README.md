# Frontend Resources

A small, reviewed collection of front-end resources, with clear advice on what to use and what to leave behind.

**[fe-resources.vercel.app](https://fe-resources.vercel.app)**

- **Resources:** links grouped into 12 topics. Each one has a description, type, level and price.
- **Guides:** one recommendation and two alternatives for common technical choices.
- **Archive:** outdated tools and what replaced them.

## Suggest a resource

Open a [resource suggestion](https://github.com/aycanogut/front-end-resources/issues/new?template=suggest-resource.yml) after reading the [contribution rules](CONTRIBUTING.md). Pull requests that only add a link are closed.

## Development

You need Node.js 24 and pnpm.

```bash
pnpm install
pnpm dev
```

| Command            | What it does                                                      |
| ------------------ | ----------------------------------------------------------------- |
| `pnpm validate`    | Checks the content files against the schema and finds duplicates. |
| `pnpm check-links` | Requests every link. Add `--write` to update `checkedAt` dates.   |
| `pnpm typecheck`   | Checks types.                                                     |
| `pnpm format`      | Formats the code.                                                 |
| `pnpm build`       | Creates a production build.                                       |

Content is in `content/`. The site is built with Next.js and Tailwind CSS.

## License

[MIT](LICENSE.md)
