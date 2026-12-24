# Handover: personal website of Utkarsh Anand

**Every session: read this file first. Before you finish, update "Current state" and add to "Session log".**
This repo will be public. Never put private details (phone numbers, keys, private documents) in it.

## 1. Current state
- **Phase:** the owner chose the Outdoors direction plus the walking robot (2026-12-24). The real front page is built from it at `/`.
- **Waiting on the owner:** approval of the front page, and corrections to its draft copy.
- **Next:** designs for the work index, case study, article and 404 pages. Then content, writing migration, project generator, finishing, launch.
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
| **Rejected:** "datasheet" look (spec tables, numbered figures, condensed caps, safety yellow) | Owner disliked it entirely once built. Do not bring it back, including hairline tables |
| Lead with the person and one memorable idea | Shared by the personal sites studied: dennissnellenberg.com, maggieappleton.com, robbowen.digital, bruno-simon.com, lynnandtonic.com, rauno.me |
| Scroll-driven walking robot in the chapter bar | Owner said yes on 2026-12-24. It stands still with reduced motion or no JavaScript |
| Front page tells a journey: rockets, legs, senses, safety | Owner wants the story to move from electrical engineering to robotics, ending at functional safety |
| Circuit board projects get one sentence | Owner does not want them highlighted |
| Company videos are embedded, never copied | They belong to the companies. YouTube loads only after a visitor presses play |
| Case studies: sensor contamination, quadruped battery and e-stop | Owner's choice |
| Blog articles move into this site | One place to maintain |
| Photos curated into content, no big gallery | Owner's choice |
| New CV PDF comes from the owner | Old copies disagree. CV button stays hidden until then |

## 4. Design rules
- The owner approves every design step, by looking at real pages with real content.
- Type: Host Grotesk. Colours: pine, moss, coral, berry (in `base.css`) plus one background per chapter (in `journey.ts`).
- Never crop photos. Items in a media row share one height, and a row never grows taller than the screen.
- Do not use a personal photo as the cover of someone else's video.
- Avoid: gradients, glass effects, rounded card grids, icon rows, skill percentage bars, typing effects, scroll animations other than the robot, invented specs or ratings, stock or generated images.
- Copy: first person, plain, specific.

## 5. How to
```bash
nvm use          # Node version is in .nvmrc (Astro 7 needs 22.23.4 or later)
npm install
npm run dev      # http://localhost:4321
npm run build    # type check, then static build into dist/
```
- Front page: `src/pages/index.astro`. Its chapters (text, photos, videos, colours) all come from `src/data/journey.ts`.
- `src/components/Trail.astro` is the chapter bar and robot. `src/components/Media.astro` shows a photo, a local clip or a YouTube video.
- Short local clips: `public/media/`, 540 px wide MP4, no sound, with a JPG cover.
- If the preview returns 404 for new pages after files were deleted, restart the dev server.
- Shared facts: `src/data/profile.ts`. Projects: `src/data/projects.ts` (temporary; moves to `src/content/work/<slug>/`).
- Images: `src/assets/img/`. Resize to 2000 px at most and strip metadata (originals can carry GPS) before adding.

## 6. Content rules
- Every claim and number needs a source: old site, CV, project README, or the owner.
- Company descriptions come only from public pages: synapticon.com (Positron Safety AI), strider-robotics.in (About). Strider news from after July 2025 is not the owner's work.
- The CV supports the radio emergency stop, battery system and CAN work at Strider.
- Altair altitude: the team's video says 10,331 ft, the STEWIE README says about 10,380 ft. The page says "just over 10,300 feet".
- Quadruped case study uses only the public thesis PDF. Nothing internal to Strider Robotics or Synapticon.
- Do not carry over the phone number from the old repo.
- Do not use the launch photo with a watermark (old album `23.JPG`) without permission.

**Facts to confirm with the owner**
- STEWIE: old site says 2026; it flew in June 2023 (2023 is used).
- Solar tree module: old link points to the STEWIE repo (no link used).
- IISc: fellowship listed as 2022, work as Jan to Jun 2023.
- Contamination project: README credits the owner as author and three people for help with data collection. The page says the same.
- All intro and chapter copy on the front page is a draft for the owner to correct.
- Do the old blog article images have usable rights? Several are credited to "Google Search".

## 7. Session log
- **2026-12-24:** Planned the revamp and got it approved. Set up Astro, brought over photos, built design takes A, B and C. Prepared the old-site fix on a branch.
- **2026-12-24:** Pushed the old-site fix with the owner's OK. Its local clone has an HTTPS remote with no saved login, so the push used the SSH address.
- **2026-12-24:** Owner rejected takes A, B and C. Studied real personal sites and built takes 1, 2 and 3 from scratch. Old takes are in git history (commit 98e54e6).
- **2026-12-24:** Owner chose Outdoors with the walking robot. Built the real front page: four chapters, uncropped photos, company videos, clips from the contamination project. Removed the three design takes (commit 34a5ac1 has them). Not tested: reduced motion, no JavaScript, keyboard only, Lighthouse.
