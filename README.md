# Patent Learning Lab

An interactive e-learning prototype that explains how patents are granted, step by step.
Learners choose a patent system and work through a short micro-course, practise with a realistic scenario and ask an AI tutor. A demo mode shows how instructors and admins could use learning data and manage the platform.

**Live demo:** https://gizemski.github.io/patent-learning-lab/

> **Demo mode, no real login.** The Learner, Instructor and Admin roles are switched with a button in the header. There is no authentication, and all learner and user data shown is fictional sample data.
>
> Concept prototype. Not affiliated with or endorsed by the European Patent Office or any other patent office named. The content is a simplified, entry-level summary and is not legal advice.

---

## Features

| | |
|---|---|
| **Patent system pathways** | Learners first choose a patent system. The **European patent** pathway is available; further pathways (PCT, USPTO, JPO, CNIPA, MOIP, DPMA, UKIPO) are shown as *coming soon*, and learners can register their interest. |
| **Micro-course** | Six short lessons on one visual timeline, from filing to opposition. Each lesson is built from reusable blocks and ends with one key takeaway; the last lesson adds a flashcard review of key terms and a *before grant / after grant* sorting activity. |
| **Scenario quiz** | Six questions based on a fictional start-up and its real deadlines, with instant feedback, explanations and a 70% pass mark. |
| **Certificate** | Unlocked after completing all lessons and passing the quiz. |
| **AI tutor (mock-up)** | Answers only from a curated set of approved sources and always shows the source. If it can't answer reliably, it says so and hands the question over to a human expert. |
| **My courses** | The selected course with its completion (percentage, status: not started, in progress or completed, and the next step), plus the learner's own progress: lesson timeline, lessons completed, best quiz score and certificate status. Learners see only their own data. |
| **Roles (demo mode)** | A *View as: Learner / Instructor / Admin* switcher in the header, labelled *Demo mode – no real login*. See [Roles](#roles-demo-mode) below. |
| **Instructor dashboard** | Course insights (completion, drop-off per lesson, difficulty per quiz question, learner regions) with each finding linked to a content change, a list of fictional demo learners and their progress, a read-only content preview per lesson, optionally in all three languages side by side, and a block gallery with a working example of every lesson block type. Uses clearly labelled sample data. |
| **Admin area** | Switch each pathway between *available* and *coming soon*, change the roles of fictional users, and review an activity log. Pathways switched on without content show learners an *in preparation* page. |
| **Three languages** | English, German and French. |
| **Practice (guided walkthrough)** | A fictional *Practice Filing Portal*: learners prepare a European patent application for an invented company from a case file. A floating **coach** gives one instruction at a time, checks the step and gives a short, specific hint when something is not right. Learners can *Repeat instruction*, use *Show me where* (the field is highlighted and focused) or *Ask an expert*. The coach remembers steps that needed another try in earlier practice. Every procedural fact links to its official source; no fee amounts are shown. Completion and mistake counts are stored only in the browser and can be reset. |
| **Practice (role-play)** | Learners act as a trainee in a patent support team. A fictional inventor in a hurry asks what happens next and what she has to pay. Learners pick replies (branching dialogue with feedback and sources), complete steps in the practice portal along the way, and get a short summary per criterion with the time taken. Wrong replies can be tried again; only the first try counts. |
| **Practice (test mode)** | The walkthrough form and the role-play questions on your own: no coach, no hints, one try per question. A scorecard rates five criteria (correct procedural step, deadline identified, fees explained, clear communication, checked completeness) with one sentence of feedback each, the time taken and a list of what to review. Results are stored only in the browser. |
| **Your practice results** | A results page for the learner's own data: completed walkthroughs, role-plays and tests, the best test result, the average per criterion (chart with table view), the most frequent mistakes, the learner's own ratings, and a coach log of the last 20 decisions. Coach hints and AI tutor answers have a *Was this helpful?* Yes / No. Only ids, result codes and votes are stored in the browser, never typed text. |
| **Test cases** | The instructor area has a *Test cases* page that runs saved test cases live in the browser: coach checks and hints, the AI tutor's cited sources, and the guardrails for a future AI coach. Each shows passed or failed. |
| **Lesson blocks** | Lessons are lists of blocks, like in modern authoring tools: text, callout, timeline, process (step by step), accordion, tabs, flashcards, sorting activity (drag and drop or buttons), labelled graphic, knowledge check and branching scenario. Each block type is built once, works with keyboard and screen reader, and has all its texts in EN/DE/FR. |
| **Accessibility** | Designed and tested for keyboard navigation, a skip link, visible focus, readable contrast and a table view for every chart, and on mobile. Not formally audited. |

All requirements, with IDs and status, are listed in [REQUIREMENTS.md](REQUIREMENTS.md).

## Roles (demo mode)

| Role | Sees |
|---|---|
| **Learner** | Home and pathway choice, *My courses* with the course (lessons, quiz, certificate), the AI tutor, *About*, and their own progress only. Never the instructor or admin views or other learners' data. |
| **Instructor** | The instructor dashboard (course insights, demo learners, content preview, block gallery) and *About*. |
| **Admin** | Everything instructors see, plus pathway management, users and roles, and the activity log. |

**This is a demo without real authentication.** The role switcher stands in for a login. It only controls what the interface shows: on a static site anyone can choose any role, and all code and demo data can be downloaded. Pages a role may not open redirect to that role's start page. Real access control would need a server with authentication.

All demo learners, users, figures and log entries are fictional and labelled as sample data. Admin changes and the activity log are saved only in the visitor's browser (`localStorage`) and can be reset from the activity log.

## How it is built

- Plain HTML, CSS and JavaScript with no build step and no external dependencies: no web fonts, scripts or images are loaded from other servers (the site uses the visitor's system fonts). The JavaScript is split into classic scripts (no ES modules, no `fetch`), so the site works on GitHub Pages **and** when `index.html` is opened directly from disk:

```
index.html             page shell and script tags (order matters)
css/styles.css         all styles; colours, font, radii and spacing are CSS variables at the top
js/icons.js            simple line icons drawn for this project (ic())
js/i18n.js             interface strings in EN/DE/FR
js/pathways.js         list of patent-system pathways
js/content/epo.js      European pathway: lessons (as blocks), quiz, sources, tutor knowledge base, block gallery
js/content/practice-epo.js  practice tasks for the European pathway (data only)
js/content/evals-epo.js     saved test cases for the coach, tutor and guardrails
js/demo-data.js        fictional sample data (insights, demo learners, users, log)
js/state.js            browser storage, roles and access check, activity log
js/blocks.js           lesson block components (text, callout, timeline, process, accordion,
                       tabs, flashcards, sorting, graphic, check, branch)
js/coach.js            coach adapter: rule-based coach now, stub for a future AI coach
js/views/learner.js    home, course, quiz, certificate, tutor, about
js/views/instructor.js instructor dashboard, block gallery and shared chart/table helpers
js/views/admin.js      admin area
js/views/practice.js   practice hub, walkthrough with coach, role-play, test mode, results
REQUIREMENTS.md        functional and non-functional requirements with IDs and status
js/app.js              header, routing, events
```

- Content is organised as **modules per patent system**, all using the same structure (lessons, quiz, tutor knowledge base, analytics). Adding a new pathway means adding a new content module.
- Learner progress, the chosen role and the demo admin changes are stored only in the visitor's own browser (`localStorage`). No data is sent anywhere.
- The AI tutor is a mock-up that matches questions to a small, curated knowledge base. A production version could use retrieval-augmented generation (RAG) over approved content, with expert review and data-protection controls.

### Content workflow

```
Source  →  AI draft  →  Expert review  →  Accessibility check  →  Publish  →  Measure
```

AI speeds up drafting, but every fact is checked against official sources before publishing, and learner data feeds the next revision.

### Practice data format

`PRACTICE.coach` holds the coach's persona and rules: `name`, `intro`, `role`, `tone`, `rules` (list), `handover` (the *Ask an expert* text) and `examples` (sample exchanges in the coach's style). Learners can read role, tone and rules under *How this coach works*.

Practice tasks are plain data in `js/content/practice-epo.js` (a `.js` file, not JSON, so the site still works when opened from disk). To add a task, add an object to `PRACTICE.tasks`; no code changes are needed. Every text is an `{en, de, fr}` object.

```js
{
  id: "epo-file",                 // used in the URL: #practice/walk/epo-file
  path: "epo",                    // pathway the task belongs to
  modes: ["walk"],                // practice modes that offer this task
  title: {en, de, fr}, summary: {en, de, fr},
  caseFile: [ {k: {en,de,fr}, v: {en,de,fr}} ],   // the fictional facts the learner works from
  steps: [{
    id: "appType",
    kind: "radio",                // text | textarea | select | radio | checks | confirm
    label: {en,de,fr},            // field label in the portal
    help: {en,de,fr},             // optional note under the label
    options: [ {id: "legal", t: {en,de,fr}} ],     // select, radio, checks
    instr: {en,de,fr},            // what the coach asks the learner to do
    check: {is: "value", value: "legal"},
    hints: {
      empty: {en,de,fr},          // nothing entered yet
      wrong: {en,de,fr},          // entered, but not right
      opt: { natural: {en,de,fr} }// one hint per option that can be the problem
    },
    rubric: "procedure",          // scorecard criterion (used by test mode)
    src: "a58",                   // SRC key or list of keys for any fact in this step
    verify: true                  // the step states a procedural fact: re-check it against src
  }]
}
```

**Scorecard criteria** are listed once in `PRACTICE.rubric` (`{id, t}`); steps and role-play scenes refer to them by id.

**Role-plays** live in `PRACTICE.roleplays`:

```js
{
  id: "rp-next-steps", path: "epo", title, summary,
  you: {en,de,fr},                         // the learner's role
  character: {name, initials, role: {en,de,fr}},   // fictional, labelled as such
  task: "epo-file",                        // the walkthrough whose portal steps the scenes use
  start: "hello",
  scenes: {
    hello:     {kind: "talk", text, rubric: ["comm"], next: "checkDocs",
                choices: [ {t, ok: true, fb, src: "howto"}, {t, ok: false, fb} ]},
    checkDocs: {kind: "portal", step: "docs", text, next: "whatNext"},
    bye:       {kind: "end", text}
  }
}
```

A right choice leads to `next`; a wrong one shows its feedback and lets the learner try again. Only the first try of each scene is scored, against the scene's `rubric` (portal scenes use the step's `rubric`). In the dialogue the characters address each other formally (German *Sie*, French *vous*), as they would at work.

**Tests** live in `PRACTICE.tests`: `{id, path, task, roleplay, title, summary}`. A test reuses the form of `task` (without help texts or hints) and the question scenes of `roleplay` (one try, no feedback). Each criterion in `PRACTICE.rubric` has `fb: {good, mid, low}`, one sentence for 80 % or more right, 50 % or more, and below.

**Saved test cases** live in `EVALS` (`js/content/evals-epo.js`):

```js
coach: [ {task: "epo-file", step: "fees", value: ["filing"], expect: "opt:search"} ],  // result code the coach must give
tutor: [ {q: "When is my application published?", expect: ["basics", "a93"]} ],       // SRC keys the answer must cite; null = hand over
guard: [ {msg: "The filing fee is EUR 135.", expect: ["fee amount"]} ]                // problems COACH_GUARD must find
```

Add a case whenever you fix a wrong hint or answer, then run them on `#instructor/evals`.

Check types:

| `check.is` | Correct when | Extra fields |
|---|---|---|
| `value` | the chosen option is `value` (`"$lang"` = the learner's current language) | `value` |
| `contains` | the text contains all words of one language list (case and accents ignored) | `all: {en:[…], de:[…], fr:[…]}` |
| `minLen` | the text has at least `n` characters | `n` |
| `set` | every `need` option is ticked and no `forbid` option is | `need`, `forbid` |
| `checked` | the box is ticked | |

The coach shows one hint at a time: for `set`, a wrongly ticked option first, then a missing one. Results are kept per visit; only completion and mistake counts are saved in the browser.

**Coach adapter.** `js/coach.js` defines the interface `instruction(step, lang)`, `message(step, code, lang)` and `evaluate(step, value, lang)` → `{ok, code, msg}`. `ScriptedCoach` implements it with the rules above. `LlmCoachStub` marks where an AI coach could be connected later: it must call a backend you control, which holds the API key. Never put API keys or secrets in front-end code.

**Guardrails.** `COACH_GUARD` checks every reply of a future AI coach in code, outside the model: the reply must have the right shape, stay short, contain no money amounts and link only to sources in `SRC`. A reply that fails is not shown; the scripted coach answers instead. Nothing the learner types is sent anywhere.

## Run it locally

No installation needed. Download or clone the repository and open `index.html` in any modern browser, or serve the folder with any static web server (for example `python3 -m http.server`).

```bash
git clone https://github.com/gizemski/patent-learning-lab.git
```

## Roadmap

- [ ] Add further patent system pathways, starting with the international (PCT) route
- [ ] Interactive deadline calculator
- [ ] AI tutor based on retrieval over approved sources
- [ ] AI coach behind a secure backend, using the coach persona and guardrails already defined
- [ ] Learning-progress tracking via open e-learning standards (xAPI)
- [ ] Short video or animated explainers per lesson

## Sources (European patent pathway)

Every patent-law statement in the course, quiz, tutor, flashcards, sorting activity, block gallery and practice tasks restates what these official EPO sources say. Statements that could not be confirmed on an official page were removed or reworded.

- [EPO – Applying for a patent: the basics](https://epo.org/applying/basics.html)
- [EPO – How to apply for a patent](https://www.epo.org/en/new-to-patents/how-to-apply-for-a-patent)
- [EPO – Oppositions](https://epo.org/en/applying/european/oppositions)
- [EPO – Unitary Patent: start of the system](https://www.epo.org/en/applying/european/unitary/unitary-patent/start)
- [EPO – Unitary Patent: applying for unitary effect](https://www.epo.org/en/applying/european/unitary/unitary-patent/applying)
- [European Patent Convention, Art. 2 (European patent)](https://www.epo.org/en/legal/epc/2020/a2.html)
- [European Patent Convention, Art. 14 (Languages)](https://www.epo.org/en/legal/epc/2020/a14.html)
- [European Patent Convention, Art. 16 (Receiving Section)](https://www.epo.org/en/legal/epc/2020/a16.html)
- [European Patent Convention, Art. 18 (Examining Divisions)](https://www.epo.org/en/legal/epc/2020/a18.html)
- [European Patent Convention, Art. 19 (Opposition Divisions)](https://www.epo.org/en/legal/epc/2020/a19.html)
- [European Patent Convention, Art. 58 (Entitlement to file a European patent application)](https://www.epo.org/en/legal/epc/2020/a58.html)
- [European Patent Convention, Art. 75 (Filing of a European patent application)](https://www.epo.org/en/legal/epc/2020/a75.html)
- [European Patent Convention, Art. 78 (Requirements of a European patent application)](https://www.epo.org/en/legal/epc/2020/a78.html)
- [European Patent Convention, Art. 79 (Designation of Contracting States)](https://www.epo.org/en/legal/epc/2020/a79.html)
- [European Patent Convention, Art. 85 (Abstract)](https://www.epo.org/en/legal/epc/2020/a85.html)
- [European Patent Convention, Art. 89 (Effect of priority right)](https://www.epo.org/en/legal/epc/2020/a89.html)
- [European Patent Convention, Art. 90 (Examination on filing and as to formal requirements)](https://www.epo.org/en/legal/epc/2020/a90.html)
- [European Patent Convention, Art. 92 (Drawing up of the European search report)](https://www.epo.org/en/legal/epc/2020/a92.html)
- [European Patent Convention, Art. 93 (Publication of the European patent application)](https://www.epo.org/en/legal/epc/2020/a93.html)
- [European Patent Convention, Art. 94 (Examination of the European patent application)](https://www.epo.org/en/legal/epc/2020/a94.html)
- [European Patent Convention, Art. 97 (Grant or refusal)](https://www.epo.org/en/legal/epc/2020/a97.html)
- [European Patent Convention, Art. 99 (Opposition)](https://www.epo.org/en/legal/epc/2020/a99.html)
- [European Patent Convention, Art. 100 (Grounds for opposition)](https://www.epo.org/en/legal/epc/2020/a100.html)
- [European Patent Convention, Art. 101 (Examination of the opposition)](https://www.epo.org/en/legal/epc/2020/a101.html)
- [European Patent Convention, Art. 105a (Request for limitation or revocation)](https://www.epo.org/en/legal/epc/2020/a105a.html)
- [Implementing Regulations to the EPC, Rule 39 (Designation fees and deemed withdrawal)](https://www.epo.org/en/legal/epc/2020/r39.html)
- [Implementing Regulations to the EPC, Rule 62 (Extended European search report)](https://www.epo.org/en/legal/epc/2020/r62.html)
- [Implementing Regulations to the EPC, Rule 65 (Transmittal of the search report)](https://www.epo.org/en/legal/epc/2020/r65.html)
- [Implementing Regulations to the EPC, Rule 68 (Form of the publication)](https://www.epo.org/en/legal/epc/2020/r68.html)
- [Implementing Regulations to the EPC, Rule 70 (Request for examination)](https://www.epo.org/en/legal/epc/2020/r70.html)
- [Implementing Regulations to the EPC, Rule 71 (Examination procedure)](https://www.epo.org/en/legal/epc/2020/r71.html)
- [Guidelines for Examination (2026), D-I, 4 (Entitlement to file an opposition)](https://www.epo.org/en/legal/guidelines-epc/2026/d_i_4.html)

## Author

Created by **Gizem Yörür**.

© 2026 Gizem Yörür. All rights reserved.
