# Sasha Kunitsyn — A Quiet Builder

Bilingual static site for [sasha-kunitsyn.com](https://sasha-kunitsyn.com/), built with Astro 7.5.1. English is the default language; Ukrainian lives under `/uk/`. Inter and Lora, plus illustrations, are served from the same domain. A small first-party script handles the theme switch. There is no analytics and no cookies.

## Local development

Node.js and npm are required. The repo pins Node.js 24.24.0 in `.node-version`. From the project root:

```sh
npm ci
npm run dev
```

Open the local URL Astro prints, usually [localhost:4321](http://localhost:4321/).

To check a production build:

```sh
npm run build
npm run verify
npm run preview
```

The build writes `dist/`. Verify reads the generated files and checks language pairs, local links, metadata, JSON-LD, sitemap, robots.txt, RSS and llms.txt. Rebuild before verifying after a change.

## Information architecture

| Section | URL | Content type |
| --- | --- | --- |
| Home | `/` | Who Sasha is, plus highlights from the diary, cases, projects and goals |
| Diary | `/diary/` | Research diary index |
| Field Notes | `/notes/` and `/notes/[slug]/` | Same diary entries; original URLs stay in place |
| Cases | `/cases/` and `/cases/[slug]/` | Finished practical results |
| Projects | `/projects/` and `/projects/[slug]/` | Research projects with a status badge |
| Goals | `/goals/` and `/goals/[slug]/` | Mission, principles, and goals |
| About | `/about/` | Personal story |
| Now | `/now/` | Current focus |
| Contact | `/contact/` | `hello@sasha-kunitsyn.com` |
| Tags | `/tags/` and `/tags/[tag]/` | Cross-links across published pages |
| Diary RSS | `/diary/rss.xml` | Published diary entries only |

Ukrainian versions use the same paths under `/uk/`. `/path/` redirects to `/diary/`. `/products/` redirects to `/projects/`. The AI MD Exporter tool page stays at `/tools/ai-md-exporter/`.

Draft entries use `draft: true`. They stay in the repository so they can be filled in, but they are not rendered on the public site and they are excluded from the sitemap and RSS. Set `draft: false` when an entry is ready to publish.

Keep English and Ukrainian files in pairs with the same slug. Do not invent facts. If a detail is unknown, leave a draft placeholder.

## Add a diary entry

1. Create `src/content/diary/en/my-next-entry.md` and `src/content/diary/uk/my-next-entry.md`.
2. Use the diary template in both files. Keep `number`, `published`, tags and related slugs aligned.

```md
---
number: 2
title: "Entry title"
description: "Short summary for the card, search, and social previews."
published: "2026-12-25"
draft: true
tags: ["ai-agents"]
problem: "What problem or question started the work?"
changed: "What changed after the work?"
how: "How was it done?"
stumbled: "Optional: where did it go wrong?"
relatedProjects: ["ai-md-exporter"]
relatedGoals: []
relatedCases: []
---

Optional extra notes.
```

3. The public URLs stay `/notes/my-next-entry/` and `/uk/notes/my-next-entry/`. The diary index is `/diary/`.

## Add a case

Cases lead with the reader's pain and the outcome. Technical details and numbers come after that, and only when they are verified.

```md
---
title: "Case title"
description: "Short summary."
published: "2026-12-25"
draft: true
featured: false
tags: ["workflow"]
pain: "What pain did the reader have?"
outcome: "What outcome did they get?"
relatedProjects: []
relatedGoals: []
relatedDiary: []
---

Secondary details.
```

Save the pair as `src/content/cases/en/[slug].md` and `src/content/cases/uk/[slug].md`.

## Add a project

Projects are shown as research. Use an honest status: `idea`, `testing`, `running`, or `archived`. Add `endState` only when it is known: `autonomous`, `sold`, or `archived`.

```md
---
title: "Project title"
description: "Short summary."
published: "2026-12-25"
draft: true
featured: false
tags: ["tools"]
status: testing
endState: autonomous
toolPath: "tools/ai-md-exporter/"
relatedDiary: []
relatedGoals: []
relatedCases: []
---

What the project is, using only verified facts.
```

Save the pair under `src/content/projects/`. `toolPath` is optional and should point at an existing tool page when one exists.

## Add a goal

```md
---
title: "Goal title"
description: "Short summary."
published: "2026-12-25"
draft: true
tags: ["practice"]
status: active
progress: "Honest progress note. Do not invent a percentage."
relatedProjects: ["ai-md-exporter"]
relatedDiary: ["ai-agent-chat-transcripts"]
relatedCases: []
---

Why this goal matters.
```

Goal status is `idea`, `active`, `paused`, or `done`. The Goals index also shows the mission and principles from `src/lib/site.ts`.

## Shared fields

- `tags` are URL slugs such as `ai-agents`. Published pages with that tag appear on `/tags/[tag]/`.
- `relatedProjects`, `relatedGoals`, `relatedCases` and `relatedDiary` are slugs from the matching collection.
- After any content change, run `npm run build` and `npm run verify`.

## Profile

- For the avatar, add a square JPEG at `public/images/sasha-avatar.jpg` and rebuild. Without a photo, the header shows the SK monogram.
- Biography, interface copy and contacts live in `src/lib/site.ts`.
- The share image is `public/images/quiet-builder.jpg` at 1200 × 630. The homepage illustration is `public/images/forest.svg`.
- The homepage and About portrait use `public/images/sasha.webp`, with `public/images/sasha.jpg` as the fallback file. If neither file exists, the hero shows an SK initials placeholder.

## Cloudflare Pages

### Automatic builds from GitHub

1. Push the source to the repository. `package.json` must sit at the root of the selected directory. Commit `package-lock.json`.
2. In Cloudflare, open **Workers & Pages → Create application → Pages** and import the GitHub repository.
3. Choose the production branch and set:

| Field | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js | `24.24.0` from `.node-version` |

4. Deploy and check the `pages.dev` URL. Under **Custom domains**, add `sasha-kunitsyn.com` and finish DNS as Cloudflare instructs. Canonical URLs already point at that domain.
5. Leave automatic analytics injection off so the site stays free of third-party scripts.

### Direct upload

For a Pages project that uses Direct Upload, upload the `dist/` folder or a ZIP of its contents. `index.html` belongs at the top level of the archive. Rebuild and upload again after changes.

[Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/) · [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
