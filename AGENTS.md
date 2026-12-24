# Handover: personal website of Utkarsh Anand

**Every session: read this file first. Before you finish, update "Current state" and add to "Session log".**
This repo is public. Never put private details (phone numbers, keys, private documents) in it.

## 1. Current state
- **Phase:** live since 2026-12-24 at https://utkarshanand140.github.io (public repo of the same name).
- **Waiting on the owner:** corrections to the draft copy, and the open facts in section 6.
- **Next:** nothing planned. The original eight-step plan is finished. New robotics projects are expected; see "Add a project".
- **Needed from the owner:** new CV PDF. Also the website field on the GitHub profile still has the old address (it redirects).
- **Publishing:** every push to `main` checks, builds and publishes (`.github/workflows/deploy.yml`). A failed check leaves the live site as it was. So push only what the owner has approved.
- **Old sites:** both Netlify sites (`utkarshanand221`, `utkarsh-blogs`) only redirect here since 2026-12-24. The rules are in `redirect/_redirects` in the repos `personal-website` and `personal_blogs`. If a page address changes here, change it there too. To bring an old site back, revert its last commit. Keep both Netlify sites running, because links on papers and old CVs point to them.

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
| RWTH Aachen University is named in the hero, chapter bar, Study section, case study and footer | Owner wants recruiters to see it, but does not want to boast: the name only, no rankings, Excellence or TU9 lines. The RWTH logo is protected, so do not use it without permission |
| Synapticon is underlined wherever it is named as the current internship (`.mark`, `Marked.astro`, `now` in `journey.ts`) | Owner wants it clear that the internship is current. Change all of these when it ends |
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
- Shared facts: `src/data/profile.ts`.
- Print: `src/styles/print.css` makes the paper version of every page (front page 3 sides of A4). After changing a layout, look at a print preview.
- Link preview: `public/preview.jpg` (1200 x 630) comes from `scripts/preview-image.html`. To remake it, take a screenshot with `firefox --headless --window-size=1200,630 --screenshot preview.png file:///full/path/to/scripts/preview-image.html` and save it as a JPG. It leaves out the internship on purpose, because shared previews stay around for a long time. Case studies get their own from their cover photo (`src/pages/work/[id]/preview.jpg.ts`).
- Article feed: `/rss.xml`, built by `src/pages/rss.xml.ts`.
- **Add a project:** `npm run new:project "Name" path/to/photo.jpg`. The photo is optional; it is resized and its metadata removed. This makes `src/content/work/<slug>/` from `scripts/project-template.mdx` as a draft. Replace every TODO, then delete the `draft: true` line.
  - Drafts show only in the local preview. The build stops if a published project still says TODO, or if a field, cover photo or image description is missing.
  - `tier: lead` is large and also appears on the front page after the journey, unless a chapter in `journey.ts` already covers it (`work:`). `standard` is a short entry. `archive` is only on the Work page.
  - `order`: the highest number comes first. The generator gives a new project the top number.
  - A project without text below its fields has no page of its own; it links to its first link. All fields are in `src/content.config.ts`.
  - To remove a project, delete its folder and restart the preview.
- **Add an article:** make `src/content/writing/<slug>/index.md` with the fields in `src/content.config.ts`.
- Case study components: `Row.astro` (photos, clips, videos) and `Verdict.astro` (the try-it panel; it repeats the rules of `contamination_monitor_node.py`, so change both together). `StopDemo.astro` is the emergency stop drawing. It and the chapter bar share the robot in `Dog.astro` and `src/lib/dog.ts`.
- Formulas: `$...$` and `$$...$$` become MathML at build time through a small plugin in `astro.config.mjs`.
- `npm audit` reports issues in Astro's build-time SVG optimiser. They do not reach the published site. Do not run `npm audit fix --force`; it downgrades Astro.
- Images: `src/assets/img/`. Resize to 2000 px at most and strip metadata (originals can carry GPS) before adding.

## 6. Content rules
- Every claim and number needs a source: old site, CV, project README, or the owner.
- Company descriptions come only from public pages: synapticon.com (Positron Safety AI), strider-robotics.in (About). Strider news from after July 2025 is not the owner's work.
- The degree is called "M.Sc. Robotic Systems Engineering" (not "Robotics"). Run by RWTH International Academy, awarded by RWTH Aachen University.
- Contamination case study: numbers come from the code, not from `docs/Architecture.png`, which gives a different time window (1.5 s; the code uses 4 s). No accuracy figure exists, so none is claimed.
- The CV supports the radio emergency stop, battery system and CAN work at Strider.
- Altair altitude: the team's video says 10,331 ft, the STEWIE README says about 10,380 ft. The page says "just over 10,300 feet".
- Quadruped case study uses only the public thesis PDF (linked on the page). Credit as the thesis does: safety board hardware is by Strider's team, its firmware, the emergency stop and the battery pack are the owner's. Nothing internal to Strider Robotics or Synapticon.
- Do not carry over the phone number from the old repo, or the student number and names in the thesis.
- Do not use the launch photo with a watermark (old album `23.JPG`) without permission.

**Facts to confirm with the owner**
- STEWIE: old site says 2026; it flew in June 2023 (2023 is used).
- Solar tree module: old link points to the STEWIE repo (no link used).
- IISc: fellowship listed as 2022, work as Jan to Jun 2023.
- Contamination project: README credits the owner as author and three people for help with data collection. The page says the same.
- All intro and chapter copy on the front page is a draft for the owner to correct.
- Arduino article: the old text said UDP, but its code is TCP. The new text says TCP. Correct?
- The CV and thesis both support the emergency stop; the thesis names a 433 MHz off-the-shelf radio module.

## 7. Session log
- **2026-12-24:** Planned the revamp and got it approved. Set up Astro, brought over photos, built design takes A, B and C. Prepared the old-site fix on a branch.
- **2026-12-24:** Pushed the old-site fix with the owner's OK. Its local clone has an HTTPS remote with no saved login, so the push used the SSH address.
- **2026-12-24:** Owner rejected takes A, B and C. Studied real personal sites and built takes 1, 2 and 3 from scratch. Old takes are in git history (commit 98e54e6).
- **2026-12-24:** Owner chose Outdoors with the walking robot. Built the real front page: four chapters, uncropped photos, company videos, clips from the contamination project. Removed the three design takes (commit 34a5ac1 has them). Not tested: reduced motion, no JavaScript, keyboard only, Lighthouse.
- **2026-12-24:** Built the work index, contamination case study, writing index, one article (RL 01, spelling fixed and one swapped term corrected) and the 404 page. Made RWTH Aachen prominent. Updated Astro to 7.5.3 and added MDX and KaTeX. Checked at 1280, 768 and 375 px, all links, and the panel by keyboard. Not tested: reduced motion, no JavaScript, Lighthouse.
- **2026-12-24:** Wrote the quadruped case study from the public thesis, with a small stop demo. Moved the other three articles in, fixed errors, dropped images without clear rights and a link to a private company repository. Removed the TU9 line, made RWTH quieter, underlined Synapticon. Checked at 1280, 768 and 375 px and all links. Not tested: reduced motion, no JavaScript, Lighthouse.
- **2026-12-24:** Built the project template and generator. New large projects now reach the front page, drafts show in the preview, and unfinished projects stop the build. Tested with eight trial projects (one to six large ones, three widths, wrong input), then removed them.
- **2026-12-24:** Added the print layout, link previews, article feed and README. Checked in Firefox and the built-in Chromium: printed PDFs, reduced motion, no JavaScript, keyboard focus, contrast, headings, touch targets, overflow at 375, 768 and 1280 px. First load of the front page is 433 KB. Lighthouse needs Chrome, which is not installed, so it is left for after launch. `.nvmrc` named a Node version too old for Astro; now 22.24.0.
- **2026-12-24:** Launched with the owner's go. Scanned all files and history for private details first. The first deploy was refused because Pages was turned on before `main` existed and only allowed `master`; corrected to `main`. All live files match the local build. Lighthouse on mobile, front page: 99 performance, 100 accessibility, 100 best practices, 100 search.
- **2026-12-24:** Turned both old Netlify sites into redirects with the owner's go and tested all 69 old addresses live. Updated the links in the GitHub profile README.
