# CLAUDE.md

Guidance for working on **Patent Learning Lab**, a multilingual (English, German, French) e-learning prototype that explains patent grant procedures.

## What this project is

- Plain HTML, CSS and JavaScript split into a few files (see below). No framework, no bundler, no npm, no build step.
- Hosted on **GitHub Pages from the `main` branch**. Whatever is on `main` is the live site.
- Three roles, **Learner**, **Instructor** and **Admin**, switched in the header. This is a **demo mode with no real login or authentication** (see rule 7).
- Learners first choose a patent system (`PATHWAYS`). Only the **European patent** pathway (`id: "epo"`, `avail: true`) has content. All other pathways are shown as *coming soon* and only let learners register interest.
- Learner progress and the chosen role are stored only in the visitor's browser (`localStorage`, key `patent-learning-lab-v1`). Demo admin changes and the activity log use a separate key, `patent-learning-lab-demo-v1`. Practice results (completed walkthroughs, mistake counts) use `patent-learning-lab-practice-v1`. Nothing is sent to any server.
- A pathway is *available* when `avail: true` (or when an admin switched it on in the demo) and has content when `content: true`. An available pathway without content shows learners an "in preparation" page (`prepView()`), never an empty course.

## Where things live

| File | Contents |
|---|---|
| `index.html` | Page shell (header with language and role switchers, `<main>`, footer) and the `<script>` tags. **Load order matters.** |
| `css/styles.css` | All styles. Design tokens (colours, font, type sizes, radii, spacing) are CSS variables in `:root` at the top: use them, do not hard-code new values |
| `js/icons.js` | `ic(name)`: simple line icons drawn for this project (decorative, `aria-hidden`). Use these instead of emojis. Do not copy icons from third-party sets: draw new ones, or add the set's licence notice |
| `js/i18n.js` | `UI` (interface strings), `PX` (pathway picker), `RX` (roles, dashboards, demo mode, activity-log texts), each `{en,de,fr}` |
| `js/pathways.js` | `PATHWAYS` list (`avail`, `content`, office and name per language) |
| `js/content/epo.js` | European pathway: `COURSE_TITLE`, `LESSONS` (each a list of blocks), `SCENARIO`, `QUIZ`, `SRC`, `KB`, and `GALLERY` (one example per block type). One file per pathway with content (`js/content/<id>.js`) |
| `js/content/practice-epo.js` | `PRACTICE`: the fictional Practice Filing Portal and the practice tasks of the European pathway (steps, checks, hints). Data only. See *Practice tasks* below |
| `js/demo-data.js` | Fictional sample data: `DATA` (insights), `PERSONAS`, `DEMO_LEARNERS`, `DEMO_USERS`, `DEMO_LOG_SEED` |
| `js/state.js` | Learner state `S`, roles (`ROLES`, `PAGES`, `ROLE_HOME`, `canView()`), demo state `D`, `logEv()`, `pathAvail()`, `pathReady()`, practice results `PS` (`noteMistake()`, `markWalkDone()`, `markRoleDone()`, `saveTestResult()`, `resetPS()`) |
| `js/blocks.js` | Lesson block components: `BLOCKS` (one entry per block type), `renderBlocks()`, `bindBlocks()`. See *Lesson blocks* below |
| `js/content/evals-epo.js` | `EVALS`: saved test cases for the coach, the tutor and `COACH_GUARD`, run on `#instructor/evals` |
| `js/coach.js` | Coach adapter: `ScriptedCoach` (rule-based, reads checks and hints from the data), `LlmCoachStub` (not connected), and `COACH`, the one the views use |
| `js/views/learner.js` | `home`, `myCourses` (with `completion()` and `myProgress`), `prepView`, `course`, quiz, certificate, `tutor`, `about` |
| `js/views/instructor.js` | Chart and table helpers (`chartCard`, `rtable`, `subnav`, `dashHead`), the `instructor` dashboard and the block gallery (`gallerySection`) |
| `js/views/admin.js` | `admin` area: pathways, users and roles, activity log |
| `js/views/practice.js` | `practice`: practice hub, guided walkthrough with the coach panel, and role-plays |
| `js/app.js` | `shell()`, `render()`, `route()` with the access check, event handling |
| `REQUIREMENTS.md` | Functional and non-functional requirements with IDs and status. Update it when a feature is added, changed or removed |

Helpers: `T()`, `P()` and `R()` return the current language object of `UI`, `PX` and `RX`; `L(obj)` picks the current language from an `{en,de,fr}` object; `esc()` escapes HTML.

Routes are hashes: `#home`, `#course` (*My courses*: the selected course, its completion and the learner's own progress), `#course/<1–n>|quiz|cert` (a lesson, the quiz, the certificate), `#practice` (practice hub), `#practice/walk/<taskId>` (guided walkthrough), `#practice/role/<roleplayId>` (role-play), `#practice/test/<testId>` (test mode and scorecard), `#practice/results` (the learner's own practice results), `#tutor`, `#about`, `#instructor[/insights|learners|preview[/<lesson>|quiz]|blocks|evals]`, `#admin[/pathways|users|log]`.

## Rules

### 1. Every patent-law fact is checked against official sources

- Before adding or changing any fact about patent law or procedure (deadlines, fees, who may act, languages, stages, durations), check it against an **official source**: the legal text (e.g. EPC articles and rules), the patent office's own guides and guidelines, or its official website.
- Every source used must be listed in the sources section: add it to `SRC`, make sure it appears on the About page, and keep the **Sources** list in `README.md` in sync.
- Each tutor answer in `KB` must point to the `SRC` entry that supports it.
- Link to the specific page or article, not just a home page. Prefer the current edition of guidelines and guides, and update links when a newer edition replaces them.
- If a fact cannot be verified, do not add it. Ask instead.
- State only what the official source says. Do not add interpretations, estimates or qualifiers (such as "normally", "usually", "most") that the source does not use.
- A `src` field (in `KB` and flashcards) may be one `SRC` key or a list of keys.
- Keep the content an entry-level summary. It is not legal advice, and the disclaimer saying so must stay.

### 2. The site stays neutral

- No references to any employer, company, organisation, job role, job application, or existing internal system or tool. Do not frame the prototype as made for, or pitched to, anyone.
- Patent offices and treaties are the **subject matter**, so they may be named where the content is about their procedure, and their official publications may be cited as sources. Keep the existing "not affiliated with or endorsed by" disclaimer.
- No logos or branding of real organisations.

### 3. Every user-facing text exists in all three languages

- Every visible string, `aria-label`, `placeholder`, `alt` text, tooltip, chart label, table header and error or feedback message needs `en`, `de` and `fr` versions. Never leave one language out or fall back to English silently.
- Add strings to the right place (`UI`, `PX`, or an `{en,de,fr}` object inside the content). Do not hard-code text in templates.
- Use correct legal terms in each language, as used in that language version of the official sources (e.g. EPO / EPA / OEB, EPC / EPÜ / CBE).
- Follow each language's typography (for example a space before `:` `;` `?` `!` in French, and `%` spacing per locale).
- German uses the informal "du", matching the existing text. French uses "vous".
- After a change, switch through EN, DE and FR and check that nothing is missing or broken.

### 4. Keep it accessible

- **Keyboard:** every interactive element can be reached and used with the keyboard, in a logical order. Use real `<button>`, `<a>`, `<input>` elements, not clickable `<div>`s. Keep the skip link working.
- **Visible focus:** never remove focus outlines without a clearly visible replacement.
- **Contrast:** text and meaningful UI elements meet WCAG 2.2 AA contrast (the token comments in `css/styles.css` list the checked pairs) (4.5:1 for body text, 3:1 for large text and UI components). Do not convey meaning by colour alone.
- **Tables:** give every data table a `<caption>` and header cells with `scope`. Wide tables use `rtable()`, which turns rows into stacked cards on phones while keeping table semantics.
- **Charts:** every chart has a table view (`chartCard` with its *Show table* toggle) and a text alternative (`role="img"` with a descriptive `aria-label`). Any new chart must follow the same pattern.
- **Dynamic content:** quiz feedback, tutor replies and results are announced via `aria-live`. Toggle buttons use `aria-pressed`; the current page in the navigation uses `aria-current`.
- Set `<html lang>` to the active language (done in `shell()`).
- **Mobile:** the layout must work on small screens (about 320 px wide and up) with no horizontal scrolling, readable text and touch targets that are large enough. Check the responsive breakpoints after layout changes.

### 5. Sample data is always labelled as sample data

- Any figure or person that is not real (insights, KPIs, charts, demo learners, demo users, activity log) must be visibly labelled as sample data on the same screen, in all three languages (see `sampleLbl` and the `.sample` badge).
- Never present sample numbers as real learner, office or market statistics.
- The quiz scenario and its people are fictional; keep them clearly fictional.
- Demo names must be obviously invented placeholders (for example "Ines Example", "Ben Sample") and marked *fictional*. Never use real people, real e-mail addresses or real organisations.

### 6. Keep it working on GitHub Pages with no build step

- The site must keep working by opening `index.html` directly in a browser and when served by GitHub Pages from `main`.
- No build tools, package managers, transpilers or server-side code. No runtime dependencies and **no external resources**: no web fonts, CDNs, scripts, images or trackers from other servers (they send visitors' data to third parties). Use the system font stack in `--font`.
- Use relative paths only. Do not rename or move `index.html`.
- Keep the code to plain modern JavaScript that runs in current browsers without compilation.
- Use **classic `<script src>` files only**: no ES modules (`type="module"`) and no `fetch()` of local JSON, because both fail when `index.html` is opened from disk. Store data as `.js` files. Add every new file to the script list in `index.html` in the right order (data before views, `js/app.js` last).

### 7. Roles are a demo, not security

- There is **no real login or authentication**. The header must always show the *Demo mode – no real login* label, and Instructor and Admin views show the demo banner.
- Never add password fields, sign-in forms, real user accounts or any collection of real personal data. Keep everything in the visitor's browser.
- Every role-restricted page goes through the access check (`PAGES` and `canView()` in `js/state.js`, enforced in `route()` and `render()`). When you add a page, add it to `PAGES` for exactly the roles that may see it.
- Learner views show only the learner's own progress. Never render demo learners, users, the activity log or course-wide insights in a learner view.
- Be honest about limits: on a static site anyone can pick any role and read all code and data. Do not describe the demo as secure or as real access control.

## Lesson blocks

Each lesson in `LESSONS` is `{when, t, blocks:[…]}`. A block is a plain object with a `type` and its texts as `{en,de,fr}` objects. `js/blocks.js` builds every type once; lessons, the instructor preview and the block gallery (`#instructor/blocks`) all render through `renderBlocks(list, lang, idPrefix, headingLevel)` followed by `bindBlocks(container)`.

What every block type does, and must keep doing:

- **Texts in three languages.** Content texts come from the block (`{en,de,fr}`); button labels and feedback come from `UI[lang].blk`. A missing language is logged as a console error, never replaced with English.
- **Keyboard and screen reader.** Real buttons only. Interactive blocks have their own `aria-live` region and announce every change (step, card side, placement, feedback, scene). Focus stays on, or moves to, the control the learner used.
- **Facts.** Any patent-law fact in a block follows rule 1, like the rest of the content. Flashcards can name the `SRC` entry that supports each card (`src`).
- **State.** What a learner does inside a block is kept in memory for the visit (`BLK_STATE`, so switching language keeps it) and is never saved. Lesson completion and the quiz work as before.
- `title` is optional on every block and renders as a heading one level below the lesson title. Separate paragraphs in a text with a blank line (`\n\n`).

### Block types with examples

**text**: paragraphs of running text.
```js
{type:"text", body:{en:"First paragraph.\n\nSecond paragraph.", de:"…", fr:"…"}}
```

**callout**: a highlighted note, e.g. the key takeaway at the end of each lesson.
```js
{type:"callout", body:{en:"Key takeaway: …", de:"Kernaussage: …", fr:"À retenir : …"}}
```

**timeline**: dated stages in order (an `<ol>`); `d` is optional.
```js
{type:"timeline", title:{…}, items:[{when:{en:"18 months",…}, t:{en:"Publication",…}, d:{…}}]}
```

**process**: steps shown one at a time (numbered step buttons, Previous/Next, "Step 2 of 6"), with a switch to show all steps.
```js
{type:"process", title:{…}, steps:[{t:{en:"File the application",…}, d:{en:"…",…}}]}
```

**accordion**: headings with buttons (`aria-expanded`) that open and close their panels.
```js
{type:"accordion", title:{…}, items:[{t:{en:"Receiving Section",…}, d:{en:"…",…}}]}
```

**tabs**: WAI-ARIA tabs; arrow keys, Home and End move between tabs. Without a `title`, the tab list is labelled "Topics".
```js
{type:"tabs", title:{…}, items:[{t:{en:"Not patentable",…}, d:{en:"…",…}}]}
```

**flashcards**: one card at a time; the card is a button that turns between term and definition. `src` (optional) is a key of `SRC`, shown on the back.
```js
{type:"flashcards", title:{…}, cards:[{front:{en:"Priority date",…}, back:{en:"…",…}, src:"basics"}]}
```

**sorting**: cards are dragged into groups (mouse anywhere on a card; touch and pen on the grip) or moved with the group buttons on each card. Every placement gets feedback at once: right placements lock, wrong ones can be moved again. A summary says how many were right on the first try.
```js
{type:"sorting", title:{…}, prompt:{…},
 groups:[{id:"before", t:{en:"Before grant",…}}, {id:"after", t:{en:"After grant",…}}],
 items:[{t:{en:"Request for examination",…}, g:"before"}]}
```

**graphic**: a drawing (`svg`, an inline SVG string with no text in it) or an image (`src`, a relative path), with numbered marker buttons placed in percent (`x`, `y`). Each marker opens its explanation below the graphic; all labels are also available as a list. `alt` is required.
```js
{type:"graphic", title:{…}, alt:{en:"Diagram: …",…}, svg:PROC_SVG,
 markers:[{x:7.5, y:50, t:{en:"Filing",…}, d:{en:"…",…}}]}
```

**check**: a single question (like the quiz): pick an option, *Check answer*, then feedback with an icon, text and the explanation `w`; *Try again* resets it. `a` is the index of the correct option.
```js
{type:"check", q:{en:"…?",…}, o:{en:["…","…","…"],de:[…],fr:[…]}, a:0, w:{en:"…",…}}
```

**branch**: scenes with choices. Each choice gives feedback (`fb`, shown as right or not quite with `ok`) and leads to a scene (`to`, which may be the same scene to let the learner try again). A scene without `choices` ends the scenario. People in scenarios are fictional and labelled as such (rule 5).
```js
{type:"branch", title:{en:"Lena's next steps (fictional)",…}, start:"search",
 scenes:{
  search:{t:{…}, text:{…}, choices:[{t:{…}, to:"grant", ok:true, fb:{…}}, {t:{…}, to:"search", ok:false, fb:{…}}]},
  grant:{t:{…}, text:{…}}
 }}
```

### Adding a block type

1. Add an entry to `BLOCKS` in `js/blocks.js` with `render(b, lg, id, h)` (returns HTML, reads its state with `bstate(id, init)`) and, if it is interactive, `bind(c)`; use `c.redraw(focusSelector)` and `c.say(message)` as the existing types do.
2. Add its labels to `UI[lang].blk`, its name and description to `RX[lang].galNames` / `galDesc`, and an example to `GALLERY`, all in EN, DE and FR.
3. Add its styles to the *lesson blocks* part of `css/styles.css`, using the tokens.
4. Document it here with an example, and check it with keyboard only, in all three languages and at 320 px.

## Practice tasks

Practice tasks live in `PRACTICE` (`js/content/practice-epo.js`, one file per pathway). The format is documented in `README.md` (*Practice data format*). Rules for this part:

- **Fictional and neutral.** The Practice Filing Portal is a plain training form. It must not copy the look, names, logos, field layout or workflow of any real patent office's system. Companies and people are obviously invented and labelled *fictional*.
- **Facts.** A step that states a procedural fact has `src` (SRC keys) and `verify:true`. Rule 1 applies in full: check the fact before adding it. Never give fee amounts; name fee types only and point to the current official fee schedule.
- **Coach.** Views call only the adapter (`COACH.instruction()`, `COACH.message()`, `COACH.evaluate()`), never the checks directly. A language-model coach must go through a backend you control: never put API keys or secrets in front-end code. Every AI reply must pass `COACH_GUARD`; add a check there when you add a checkable rule to `PRACTICE.coach.rules`.
- **Coach panel.** It floats over the page (a reserved right-hand column from 900 px, a bottom sheet on phones) and comes first in the DOM, so keyboard users reach it first. The current field has a *Back to the coach* button that appears on focus. Feedback is stored as data (kind, step, code) and worded at render time, so it follows language switches. Announcements go through the page's `#announce` live region.
- **State.** What the learner types is kept in memory for the visit (`PR_FORM`); only completion and mistake counts are saved, under `patent-learning-lab-practice-v1`, with a reset button on the practice hub. An empty field is not counted as a mistake.
- Hints are short and specific (what is wrong and where to look), never just "wrong".
- **Tests** (`PRACTICE.tests`) reuse a task's form and a role-play's questions without help, hints or feedback. Scores use `PRACTICE.rubric`; every criterion needs `fb.good`, `fb.mid` and `fb.low` in all three languages. Saved results keep only ids and result codes, never typed text.
- **Test cases** (`EVALS`): when you fix a wrong hint, tutor answer or guardrail, add a case for it. All cases must pass on `#instructor/evals` before you finish a change. The page shows live results, not sample data, and says so.
- **Your results** (`#practice/results`) shows only the learner's own data from `PS`, labelled as their own data (not sample data). *Was this helpful?* (`helpful(key)`) stores only the rated item's id and the vote (`PS.fb`); the coach log (`PS.log`, last 50) stores activity, item id and result code. Never store what the learner typed, the tutor question included.
- **Role-plays** (`PRACTICE.roleplays`): the character is invented, named like a placeholder and labelled *fictional*. Wrong replies must teach something (never promise outcomes or dates, never guess fee amounts). Facts in replies or feedback carry `src`. Inside the dialogue the characters use the formal address (German *Sie*, French *vous*); everything that speaks to the learner keeps German *du*.

## Adding a new patent-system pathway

Pathways share one structure: lessons, quiz, tutor knowledge base, sources and analytics. To make a *coming soon* pathway available, add its content in the same shape as the European pathway in `js/content/<id>.js` (lessons as lists of blocks), add the script to `index.html`, set `avail: true`, `content: true` and a `desc`, and apply every rule above: verified official sources, all three languages, accessible, sample data labelled. (The views currently read the European content globals directly; a second content pathway needs them to look up content by pathway id.)

## Before finishing a change

- [ ] Patent-law facts checked against official sources, and listed in `SRC`, the About page and `README.md`
- [ ] No references to employers, organisations (other than the patent offices as subject matter), job roles, applications or internal systems
- [ ] All new or changed text present in EN, DE and FR
- [ ] Keyboard, focus, contrast, chart table views and mobile layout still work (including the lesson blocks in the block gallery)
- [ ] Sample data and demo people labelled as such
- [ ] Role access still correct: learners cannot open instructor or admin pages, and the demo-mode label is visible
- [ ] All saved test cases pass on `#instructor/evals`
- [ ] Opens directly in a browser with no build step; no console errors
