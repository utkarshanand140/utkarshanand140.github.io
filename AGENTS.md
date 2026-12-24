# Handover: personal website of Utkarsh Anand

**Every session: read this file first. Before you finish, update "Current state" and add to "Session log".**
This repo will be public. Never put private details (phone numbers, keys, private documents) in it.

## 1. Current state
- **Phase:** design round 1. Three front page directions are built; the owner has not chosen yet.
- **Waiting on the owner:** pick A, B, C or a mix.
- **Next:** round 2 (visual system page), round 3 (all page designs), then content, writing migration, project generator, finishing, launch.
- **Not yet done:** no GitHub repo, not deployed, no deploy workflow. The old site is still live.
- **Old site fix:** done on 2026-12-24. Template demo pages and another person's awards list were removed from the old repo, pushed, and confirmed gone (404) on the live site.
- **Also found:** the old blog site serves a placeholder "Lorem ipsum" CV at `utkarsh-blogs.netlify.app/uploads/resume.pdf`. It goes away when that site becomes a redirect.

## 2. What this is
A from-scratch replacement for a Hugo academic-template site (`utkarshanand140/personal-website`, on Netlify).
- **Audience first:** robotics employers.
- **Goals:** a distinctive look that does not read as AI-generated, lasts for years, costs nothing, and makes adding robotics projects easy. Projects will become the main content.

## 3. Decisions and reasons
| Decision | Reason |
|---|---|
| Astro, static, plain CSS, no UI framework | No theme to fight, checked content fields, built-in image resizing |
| GitHub Pages at `utkarshanand140.github.io` | Free for public repos; owner will not pay. Netlify pauses a site when free credits run out |
| Old Netlify site stays only as a redirect | Keeps links on CV and papers working (Pages has no server redirects) |
| "Datasheet" visual idea | Owner chose it over photo-led and bold editorial as the overall direction |
| No interactive centrepiece | Owner's choice |
| Case studies: sensor contamination, quadruped battery and e-stop | Owner's choice |
| Blog articles move into this site | One place to maintain |
| Photos curated into content, no big gallery | Owner's choice |
| New CV PDF comes from the owner | Old copies disagree. CV button stays hidden until then |

## 4. Design rules
- The owner approves every design step, by looking at real pages with real content.
- Type: Archivo variable, self-hosted. Condensed widths for headings.
- Colour: white, near-black, safety yellow `#ffd000` (only as a fill under black text). Dark mode follows the system.
- Avoid: gradients, glass effects, rounded card grids, icon rows, skill percentage bars, typing effects, scroll animations, invented specs or ratings, stock or generated images.
- Copy: first person, plain, specific.

## 5. How to
```bash
nvm use          # Node version is in .nvmrc (Astro 7 needs 22.23.4 or later)
npm install
npm run dev      # http://localhost:4321
npm run build    # type check, then static build into dist/
```
- Design takes: `/design/a/` (strict datasheet), `/design/b/` (photo-led), `/design/c/` (typographic). Delete `src/pages/design/` once a direction is built as the real pages. `/` only redirects to take A until then.
- Shared facts: `src/data/profile.ts`. Projects: `src/data/projects.ts` (temporary; moves to `src/content/work/<slug>/`).
- Images: `src/assets/img/`. Resize to 2000 px at most and strip metadata (originals can carry GPS) before adding.

## 6. Content rules
- Every claim and number needs a source: old site, CV, project README, or the owner.
- Quadruped case study uses only the public thesis PDF. Nothing internal to Strider Robotics or Synapticon.
- Do not carry over the phone number from the old repo.
- Do not use the launch photo with a watermark (old album `23.JPG`) without permission.

**Facts to confirm with the owner**
- STEWIE: old site says 2026; it flew in June 2023 (2023 is used).
- Solar tree module: old link points to the STEWIE repo (no link used).
- IISc: fellowship listed as 2022, work as Jan to Jun 2023.
- Contamination project: README lists four authors but also says all work was done by one.
- "Robotics systems engineer" as the headline role, and the statement and description copy in `profile.ts`, are drafts.
- Do the old blog article images have usable rights? Several are credited to "Google Search".

## 7. Session log
- **2026-12-24:** Planned the revamp and got it approved. Set up Astro, brought over photos, built design takes A, B and C. Prepared the old-site fix on a branch.
- **2026-12-24:** Pushed the old-site fix with the owner's OK. Its local clone has an HTTPS remote with no saved login, so the push used the SSH address.
