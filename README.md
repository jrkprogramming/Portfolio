# Kai Productions

The Kai Productions website: what we build, and a form where people send us app
ideas. Next.js (Pages Router), Tailwind and three.js, hosted on Vercel.

## Run it

```bash
npm install
npm run dev
```

`npm test`, `npm run lint` and `npm run build` should all pass before merging.

## Where things are

- `data/apps.ts`: the apps on the page. To mark one live, set `status: 'live'` and its `url`. `showcase` gives it a full section.
- `public/apps/`: phone screenshots, 780x1688. They show made-up data. Never use a real person's.
- `public/og.png`: the picture shown when someone shares the link.
- `lib/heroScene.ts`: the 3D hero. It covers the plain phones once loaded; without WebGL they stay.
- `pages/api/ideas.ts`: saves a form submission as a GitHub issue.
- `pages/dashboard.tsx`: private page for reviewing ideas.
- `docs/idea-pipeline.md`: the stages an idea goes through, and the rules agents follow.

## Settings

Set these in Vercel, then redeploy. `.env.example` has the same list for local work.

| Variable | Needed for |
| --- | --- |
| `IDEAS_REPO` | The form and dashboard. A **private** repo, as `owner/name` |
| `IDEAS_TOKEN` | The form and dashboard. Fine-grained token for that repo only, Issues: read and write |
| `DASHBOARD_PASSWORD` | The dashboard. At least 16 characters. Changing it signs everyone out |
| `RESEND_API_KEY`, `IDEAS_NOTIFY_EMAIL` | Optional email when an idea arrives |

Until these are set, the form asks visitors to try again later and the dashboard stays off.
