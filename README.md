# tim. — personalised learning & academic intelligence for Malaysian schools

> *Bukan sekadar jawapan. Kefahaman.* — Not just answers. Understanding.

An interactive product demo: a phone-sized app with a personal AI tutor named Tim for students from **Tahun 1 to Tingkatan 5**, plus a teacher view, a school-leader view and a parent digest. All AI is simulated and all data is dummy. Nothing leaves the browser.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5199. On a wide screen you get the phone plus a **demo panel** (switch role, persona and language, plus a "Try this" checklist) and a **"Why this screen"** note. Below 520px wide it runs full-screen like a real phone app.

The demo panel's **Phone size** picker redraws the app in five real phones: Small 320 × 568 (old Androids, iPhone SE 1st gen), iPhone SE 375 × 667, Android 360 × 780 (punch-hole), iPhone 390 × 844 and Large 430 × 932. Each one has its own status bar and safe areas, so you can check every screen on a small phone without leaving the desk.

## A 5-minute demo path (for a school pitch)

1. **First launch** → Student → DELIMa sign-in → tap **Form 2** → class found → warm-up (5 adaptive questions) → *Understanding Map* reveal.
2. **Home** → *Start* → answer `−12 ÷ (−3)` with **−4**, then **Yes** to *Confirm?*. Tim diagnoses a *sign slip*, teaches with RM debts at the kantin, gives a twin question, and logs a re-check.
3. Third question, *make x the subject* → pick **x = (y − 5)/2**. Tim asks one **diagnostic probe** (`−6 ÷ (−2)`). Get it wrong and the **root-cause trace** shows the Form 2 struggle actually starts in a **Form 1** gap. Fix the root, climb back up, then a twin question. *(Get the probe right instead and you take a shorter path. Same wrong answer, different cause, different journey.)*
4. **Summary** → *See my progress*: Then vs Now, the mistakes being fixed, and what parents see.
5. **Learn** → Mathematics → *Understanding Map* → Topic → 4-minute story lesson → *Snap a question* (camera → Socratic help, never the answer).
6. **Teacher** (demo panel) → *Class Learning Intelligence*: "11 students… 7 trace to Form 1" → **See plan**: the cause split (7 root vs 4 slips), a 15-minute re-teach, AI-matched pairs and an exit ticket → **Assign**.
7. **PBD** tab: TP levels suggested from every answer; the teacher confirms only borderline cases, then exports.
8. **School** view: SPM headcount (projected GPS vs ETR), school-wide misconceptions, interventions, equity, hours saved. **Parent** view: the weekly WhatsApp digest.
9. Switch persona to **Aisyah (Tahun 2)**: big tiles, read-aloud, tap-to-count, no chat box. Switch **BM ⇄ EN** at any point.

## First launch and the Understanding Map

A 2.3-second film opens the first visit. A fountain pen signs Tim on ruled exercise paper. **Replay first launch** in the desktop demo plays it again. Lite mode, reduced motion and Data Saver open directly on the welcome screen. Regenerate the film and its matching pen sprite with `python3 art/launch/render.py` (Pillow and FFmpeg).

The four student tabs use one small contact sheet of hand-drawn frames. Regenerate it with `python3 art/launch/navigation.py`.

After the warm-up, the pen traces a prerequisite path from the selected pack. Students can select either labelled endpoint or explore any skill in the list. The same diagram appears in Mathematics → My map, with access to skill practice and the full network.

## Subject films

Opening a subject from Learn or a young student's Home plays its own 40-frame Blender exhibit while the chapter screen loads. **Open subject** skips straight to the chapters. Reduced motion, lite mode and Data Saver bypass the media. Direct map links and returning from a chapter go straight to the requested view.

The catalogue has 14 films. The demo packs currently use 13 subjects. Moral Education has a film ready for a pack that includes it. The [review reel](art/subjects/preview.mp4) includes all 14. To re-render an exhibit with Blender 5, FFmpeg and cwebp, run from the project root:

```sh
blender -b --python-exit-code 1 -P art/subjects/render.py -- --work /tmp/tim-exhibits --only gg
```

## The day-and-night globe

The welcome screen is a working science exhibit. A brass-mounted globe rotates eastward under fixed sunlight, with an orange pin at Kuala Lumpur. “Explore day and night” lets students turn Earth, find sunrise and sunset at the pin, and see how one rotation produces a day. The same bilingual exhibit appears on Home, separate from the daily practice assignment.

The model uses an equinox and apparent solar time. Its clock describes the angle between the Sun and the pin. Real sunrise and sunset times vary by date and differ from civil clock time. The geometry uses [Natural Earth coastlines](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) and [Natural Earth shaded relief](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-gray-earth/). [NASA’s Earth facts](https://science.nasa.gov/earth/facts/) describe Earth’s rotation and axial tilt.

### Rebuild the artwork

Open `art/globe/Day-and-night.blend` to edit the globe, lights and camera. The map is packed into the file. Play frames 1–192 for a complete rotation. To rebuild from the model script, render with Blender 5.2 and encode using FFmpeg and cwebp from the project root.

```sh
blender -b -P art/globe/render.py -- --output art/build/globe
sh art/globe/pack.sh art/build/globe
```

The film is a single muted H.264 clip. Reduced motion, data saver and lite mode show the daylight poster. All three modes still support the manual experiment with one WebP per selected hour. The player pauses offscreen, under a sheet or another screen, and in the background. The previous clay work remains available in the development clip sheet at `?kancil-lab`.

## What makes it different

| For | The idea | Where to see it |
|---|---|---|
| Student | **Diagnose the cause, not the answer.** One targeted probe question before teaching. The same wrong answer leads to different paths. | Practice → *Find out why* |
| Student | **Root-cause trace across years.** Form 2 struggles are often Form 1 gaps; fix the root, then climb back. | Tutor flow, Understanding Map |
| Student | **Confirm before checking**: choose an answer, then *Confirm?* Yes or No. No puts it back, so a mis-tap never counts as a mistake. | Practice |
| Student | **Spaced re-checks + Buku Silap.** A mistake isn't "done" until it stays fixed days later. | Mistake book, resolve card |
| Student | **Three age modes**: Tunas (Tahun 1–3), Jelajah (Tahun 4–6), Fokus (Forms 1–5). Different UI, tone, interaction and font, not just content. | Switch personas |
| Student | **Bilingual + DLP aware**: the app language and each subject's teaching medium are separate. Tim understands rojak. | Me → Language; chat |
| Student | **Growth you can see** ("Then vs Now") instead of streak guilt; weekly rhythm with rest days; class missions, no rankings. | Today, Growth |
| Teacher | **Class Learning Intelligence** that *does the work*: clusters by cause, a 15-minute plan, pairs, exit ticket, and slides. | Teacher → Today → See plan |
| Teacher | **PBD on autopilot**: TP evidence from everyday practice; the teacher stays the judge. | PBD tab |
| Teacher | **Diagnostic question builder**: AI writes wrong options that *reveal* specific misconceptions. | More → Question builder |
| School | **SPM headcount & pulse**: GPS vs ETR, borderline candidates, intervention impact, B40 equity, early disengagement flags. | School view |
| Parent | **WhatsApp weekly digest**: effort and growth, no marks or rankings, plus one "ask at dinner" question. | Parent view |

## Where I pushed back on the original idea

- **One wrong answer can't reveal its cause.** "Fractions vs multiplication" is the right insight, but the system has to *ask* before it can know. So every diagnosis starts with a single probe question, and only then branches.
- **"11 students are struggling" isn't actionable on its own.** The teacher view splits the group by *cause* (7 need a Form 1 repair, 4 just slipped), because those need different teaching. It then writes the plan, pairs and exit ticket, so acting on it costs the teacher minutes, not an evening.
- **Schools don't buy "an AI tutor".** They buy back teacher time, PBD evidence and SPM headcount: the things principals and PPDs are measured on. The school view is built around those.
- **No leaderboards, no streak guilt.** Rankings demotivate the students who most need help. Rhythm, rest days, shared class missions and visible personal growth bring students back for better reasons.
- **A 7-year-old shouldn't get a chatbot.** Tunas mode is tap, count, listen and stickers: no typing and no free-text AI.
- **The tutor never just hands over the answer.** Snap-a-question asks for the first move; "just show me" is allowed but logged for a re-check.

## Commercial model (to validate with pilot schools)

- **School licence per student per year**, sold per school or bundled per PPD/JPN. The teacher and school dashboards are part of the licence, and parents use it free.
- **Pilot first**: one term with 2–3 schools, measured on teacher hours saved, PBD completion and misconception re-check pass rates. Those numbers are the sales deck.
- **Low-data by design**: offline packs and a text-first data saver, so B40 and rural schools aren't left out (and it makes a stronger equity case for funding).
- **Distribution**: DELIMa sign-in (no new accounts), KSSR/KSSM alignment, and timing around the **2027 curriculum roll-out**.

## What's simulated vs. what a real build needs

All tutor dialogue is scripted per misconception flow (see `src/data/packs/*`), and all students, classes and schools are dummy data. A real product needs:

- an LLM with tutoring guardrails;
- an item bank tagged to KSSM *Standard Pembelajaran* plus a misconception taxonomy;
- DELIMa SSO;
- PDPA-compliant data residency in Malaysia;
- teacher review of AI-generated content.

## Code map

- `src/screens/` holds the student, teacher, school, parent and onboarding screens.
- `src/data/packs/` holds the four personas: `tunas` (Aisyah, Tahun 2), `primary` (Hana, Tahun 4), `lower` (Aiman, Form 2) and `spm` (Meow, Form 5).
- `src/data/maths/` holds the Tahun 1 – Tingkatan 5 syllabus and question bank; `art/figs/` holds the Blender figure engine.
- `src/data/maths/kbat/` holds 55 KBAT questions, five per year. Each tells a short story, one sentence per line, before asking its question, and each wrong answer records the line a careless reader skipped, so Tim can point back to it. Their pictures (market stalls, tanks, plans, maps and cards) come from `art/figs/scenes.py`.
- `src/data/dsl.js` defines the tutor-flow building blocks (probe → diagnose → teach → twin → resolve).
- `src/components/GlobeStudy.jsx` handles playback, scroll response and fallback. `src/components/Brand.jsx` contains the wordmark and tutor mark.
- `art/globe/render.py` models, lights and animates the sculpture. `art/globe/pack.sh` encodes the film and 24 solar-hour poses in `public/globe/`.
- `src/lib/frame.js` defines the desktop preview’s five phone sizes.
- `src/lib/nav.jsx` is the native-style stack navigation; `src/lib/store.jsx` keeps demo state in localStorage (Demo panel → *Reset demo* clears it).

## Research consulted

- New school curriculum rolling out in stages from 2027 — [The Star](https://www.thestar.com.my/news/nation/2026/02/11/new-school-curriculum-to-roll-out-in-stages-from-2027), [NST](https://www.nst.com.my/amp/news/nation/2026/07/1497580/moe-steps-preparations-2027-school-curriculum)
- School-based final exams replacing UPSR/PT3 — [The Vibes](https://www.thevibes.com/articles/news/114390/new-school-final-exams-replace-upsr-and-pt3-without-impacting-spm-performance)
- PBD and teacher workload — [Utusan](https://www.utusan.com.my/nasional/2024/03/pbd-tidak-bebankan-guru/)
- Local edtech landscape (Pandai) — [The Star](https://www.thestar.com.my/business/business-news/2025/07/26/pandais-vision-for-smarter-learning), [SAYS](https://says.com/my/tech/pandai-app)
- DELIMa as the national learning identity — [DELIMa](https://sites.google.com/moe-dl.edu.my/delima-eo/utama)

Motion references included [Joan Kamberaj’s Paperplane](https://dribbble.com/shots/5247200-Paperplane), [Helix Type Animation](https://recent.design/i/aolkkke-helix-type-animation), [Kevin Andersen’s Kinetic Folds](https://www.behance.net/gallery/5091445/Kinetic-Folds) and [Not Boring Weather on Mobbin](https://mobbin.com/explore/screens/8263a736-3629-4b69-932d-5fb08c19d22a). The globe, stand, lighting and rotation were built for Tim.
