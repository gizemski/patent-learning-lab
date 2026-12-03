# Requirements – Patent Learning Lab

This document lists what the Patent Learning Lab must do (functional requirements) and the qualities it must have (non-functional requirements). Each requirement has an ID, so it can be referred to in issues, commits and tests.

**Status:** *Built* (in the current version) or *Planned* (see the roadmap in [README.md](README.md#roadmap))

Developer rules for keeping these requirements met are in [CLAUDE.md](CLAUDE.md).

---

## 1. Purpose and scope

The Patent Learning Lab is an interactive e-learning prototype that explains how patents are granted, step by step, for beginners. It combines a short course with hands-on practice in a fictional filing portal, an AI tutor mock-up, and demo views for instructors and admins.

**In scope:** entry-level learning content on the European patent grant procedure, in English, German and French, running as a static website.

**Out of scope:** legal advice, real filing, real user accounts, real learner data, fee amounts, and any server-side processing.

## 2. Users and roles

| ID | Requirement | Status |
|---|---|---|
| ROLE-1 | There are three roles: **Learner**, **Instructor** and **Admin**, switched with a *View as* control in the header. | Built |
| ROLE-2 | The header always shows the label *Demo mode – no real login*; instructor and admin pages show a demo banner. | Built |
| ROLE-3 | Each page is allowed for a defined set of roles (`PAGES`, `canView()`). A page a role may not open redirects to that role's start page. | Built |
| ROLE-4 | Learner views show only the learner's own progress, never demo learners, users, the activity log or course-wide insights. | Built |
| ROLE-5 | The documentation states honestly that the role switch is not security: on a static site anyone can choose any role and read all code and data. | Built |

## 3. Functional requirements

### 3.1 Patent system pathways

| ID | Requirement | Status |
|---|---|---|
| PATH-1 | Learners first choose a patent system. The European patent pathway is available. | Built |
| PATH-2 | Other pathways (PCT, USPTO, JPO, CNIPA, MOIP, DPMA, UKIPO) are shown as *coming soon*; learners can register their interest. | Built |
| PATH-3 | A pathway that is available but has no content shows an *in preparation* page, never an empty course. | Built |
| PATH-4 | All pathways share one content structure (lessons, quiz, tutor knowledge base, sources, practice), so a new pathway is added as a content module. | Built |
| PATH-5 | Further pathways, starting with the international (PCT) route. | Planned |

### 3.2 Course

| ID | Requirement | Status |
|---|---|---|
| CRS-1 | A micro-course of six short lessons on one visual timeline, from filing to opposition. | Built |
| CRS-2 | Each lesson is a list of reusable blocks and ends with one key takeaway. | Built |
| CRS-3 | A scenario quiz of six questions about a fictional start-up, with instant feedback, an explanation for each answer and a 70 % pass mark. | Built |
| CRS-4 | A certificate unlocks after all lessons are completed and the quiz is passed. | Built |
| CRS-5 | *My courses* shows the selected course with its completion (percentage, status, next step) and the learner's own progress (lessons completed, best quiz score, certificate status). | Built |

### 3.3 Lesson blocks

| ID | Requirement | Status |
|---|---|---|
| BLK-1 | Eleven block types: text, callout, timeline, process, accordion, tabs, flashcards, sorting activity, labelled graphic, knowledge check and branching scenario. | Built |
| BLK-2 | Each block type is built once and used by lessons, the instructor preview and the block gallery. | Built |
| BLK-3 | Interactive blocks work with keyboard and screen reader, use real buttons and announce every change through their own live region. | Built |
| BLK-4 | The sorting activity works by drag and drop (mouse, touch, pen) and by buttons. | Built |
| BLK-5 | What a learner does inside a block is kept for the visit only (survives a language switch) and is never saved. | Built |
| BLK-6 | A missing language in a block is logged as an error, never replaced with English. | Built |

### 3.4 AI tutor (mock-up)

| ID | Requirement | Status |
|---|---|---|
| TUT-1 | The tutor answers only from a curated knowledge base (`KB`) and always shows the official source of the answer. | Built |
| TUT-2 | When it cannot answer reliably, it says so and hands the question over to a human expert. | Built |
| TUT-3 | Answers follow a language switch. | Built |
| TUT-4 | Each answer can be rated *Was this helpful?* Yes / No. | Built |
| TUT-5 | A tutor based on retrieval over approved sources, behind a backend. | Planned |

### 3.5 Practice: guided walkthrough with coach

| ID | Requirement | Status |
|---|---|---|
| PRC-1 | A fictional *Practice Filing Portal* in which learners prepare a European patent application for an invented company from a case file. The portal does not copy the look, names, layout or workflow of any real office's system. | Built |
| PRC-2 | A floating coach gives one instruction at a time and checks each step. | Built |
| PRC-3 | When a step is not right, the coach gives a short, specific hint (what is wrong and where to look), never just "wrong". | Built |
| PRC-4 | The coach offers *Repeat instruction*, *Show me where* (highlights and focuses the field) and *Ask an expert*. | Built |
| PRC-5 | The coach remembers steps that needed another try in earlier practice and gives a heads-up. | Built |
| PRC-6 | The coach's persona, tone and rules are data (`PRACTICE.coach`) and are shown to learners under *How this coach works*. | Built |
| PRC-7 | Tasks, steps, checks and hints are data (`PRACTICE.tasks`); a new task needs no code changes. | Built |
| PRC-8 | An empty field is not counted as a mistake. | Built |
| PRC-9 | Coach hints follow a language switch, and a value typed before the switch is still accepted. | Built |
| PRC-10 | Each coach hint can be rated *Was this helpful?* Yes / No. | Built |

### 3.6 Practice: role-play

| ID | Requirement | Status |
|---|---|---|
| RP-1 | Learners act as a trainee in a patent support team. A fictional inventor asks what happens next and what has to be paid. | Built |
| RP-2 | Branching multiple-choice dialogue, stored as data, with feedback and sources for each reply. | Built |
| RP-3 | Portal steps are part of the dialogue. | Built |
| RP-4 | Wrong replies teach something (never promise outcomes or dates, never guess fee amounts) and can be tried again; only the first try counts. | Built |
| RP-5 | The role-play ends with a summary per criterion and the time taken. | Built |
| RP-6 | The character has a placeholder name and is labelled *fictional*. | Built |

### 3.7 Practice: test mode and scorecard

| ID | Requirement | Status |
|---|---|---|
| TST-1 | Test mode reuses the walkthrough form and the role-play questions without coach, hints or feedback, one try per question. | Built |
| TST-2 | A scorecard rates five criteria, defined once in `PRACTICE.rubric`: correct procedural step, deadline identified, fees explained, clear communication, checked completeness. | Built |
| TST-3 | One sentence of feedback per criterion (good, mid or low), the time taken and a list of what to review. | Built |
| TST-4 | Saved results keep only IDs and result codes, never typed text. | Built |

### 3.8 Learner results

| ID | Requirement | Status |
|---|---|---|
| RES-1 | *Your practice results* shows completed walkthroughs, role-plays and tests, and the best test result. | Built |
| RES-2 | It shows the average per criterion as a chart with a table view. | Built |
| RES-3 | It shows the five most frequent mistakes with their hint, the learner's own ratings and a coach log of the last 20 decisions. | Built |
| RES-4 | It is labelled as the learner's own data (not sample data) and has a reset button. | Built |

### 3.9 Instructor area

| ID | Requirement | Status |
|---|---|---|
| INS-1 | Course insights: completion, drop-off per lesson, difficulty per quiz question and learner regions, each finding linked to a content change. Clearly labelled as sample data. | Built |
| INS-2 | A list of fictional demo learners and their progress. | Built |
| INS-3 | A read-only content preview per lesson, optionally in all three languages side by side. | Built |
| INS-4 | A block gallery with a working example of every block type. | Built |
| INS-5 | A *Test cases* page that runs saved test cases live in the browser (coach checks, tutor sources, guardrails) and shows passed or failed for each. | Built |

### 3.10 Admin area

| ID | Requirement | Status |
|---|---|---|
| ADM-1 | Switch each pathway between *available* and *coming soon*. | Built |
| ADM-2 | Change the roles of fictional users. | Built |
| ADM-3 | Review an activity log of demo admin changes, with a reset. | Built |

## 4. Content requirements

| ID | Requirement | Status |
|---|---|---|
| CNT-1 | Every patent-law fact (deadlines, fees, who may act, languages, stages, durations) is checked against an official source: the legal text, the office's guidelines or its official website. | Built |
| CNT-2 | Every source is listed in `SRC`, on the About page and in the README, linked to the specific article or page. | Built |
| CNT-3 | Facts state only what the source says, with no added estimates or qualifiers. Facts that cannot be verified are not added. | Built |
| CNT-4 | No fee amounts: fee types are named and learners are pointed to the official fee schedule. | Built |
| CNT-5 | Practice steps that state a procedural fact carry their source (`src`) and are marked for re-checking (`verify`). | Built |
| CNT-6 | Content is an entry-level summary; a disclaimer says it is not legal advice. | Built |
| CNT-7 | The site is neutral: no references to companies, employers or internal systems, no logos or branding of real organisations. Patent offices are named only as subject matter, with a "not affiliated with or endorsed by" disclaimer. | Built |
| CNT-8 | All people, companies, scenarios and figures that are not real are obviously invented and labelled *fictional* or *sample data* on the same screen. | Built |

## 5. Non-functional requirements

### 5.1 Languages

| ID | Requirement | Status |
|---|---|---|
| LNG-1 | Every visible text, label, tooltip, chart label, table header and message exists in English, German and French. | Built |
| LNG-2 | Legal terms are used as in each language version of the official sources (EPO / EPA / OEB, EPC / EPÜ / CBE). | Built |
| LNG-3 | Each language's typography is followed (e.g. a space before `:` `;` `?` `!` in French, `%` spacing per locale). | Built |
| LNG-4 | German addresses the learner as *du*, French as *vous*. Characters in role-plays use the formal *Sie* / *vous* with each other. | Built |
| LNG-5 | `<html lang>` follows the active language. | Built |

### 5.2 Accessibility (target: WCAG 2.2 AA)

| ID | Requirement | Status |
|---|---|---|
| A11Y-1 | Every interactive element can be reached and used with the keyboard in a logical order; a skip link is available. | Built |
| A11Y-2 | Focus is always visible. | Built |
| A11Y-3 | Text and UI elements meet WCAG 2.2 AA contrast; meaning is never shown by colour alone. | Built |
| A11Y-4 | Data tables have a caption and header cells with `scope`; wide tables become stacked cards on phones. | Built |
| A11Y-5 | Every chart has a table view and a text alternative. | Built |
| A11Y-6 | Feedback, tutor replies, coach hints and results are announced through live regions. | Built |
| A11Y-7 | The layout works from 320 px wide with no horizontal scrolling and large enough touch targets. | Built |
| A11Y-8 | A formal accessibility audit. | Planned |

### 5.3 Privacy and security

| ID | Requirement | Status |
|---|---|---|
| PRV-1 | No data is sent to any server. Progress, role, demo changes and practice results are stored only in the visitor's browser (`localStorage`), wrapped in error handling. | Built |
| PRV-2 | No external resources: no web fonts, CDNs, scripts, images or trackers from other servers. | Built |
| PRV-3 | No password fields, sign-in forms, real user accounts or collection of real personal data. | Built |
| PRV-4 | What learners type is never stored (only IDs, result codes and votes). | Built |
| PRV-5 | Learners can reset their progress and their practice results. | Built |
| PRV-6 | No API keys or secrets in front-end code. A future AI coach must go through a backend that holds the key. | Built |

### 5.4 AI safety (future AI coach)

| ID | Requirement | Status |
|---|---|---|
| AI-1 | The coach is behind an adapter (`instruction`, `message`, `evaluate`); views never call checks directly. A scripted coach runs today, with a stub for an AI coach. | Built |
| AI-2 | Guardrails in code (`COACH_GUARD`) check every AI reply outside the model: right shape, short, no money amounts, links only to listed official sources. A failing reply is replaced by the scripted coach. | Built |
| AI-3 | The correctness decision stays with the scripted checks; a model would only word the hint. | Built |
| AI-4 | Saved test cases (`EVALS`) cover the coach, the tutor and the guardrails. A case is added for every fixed wrong hint or answer, and all cases must pass before a change is finished. | Built |
| AI-5 | An AI coach behind a secure backend, using the existing persona and guardrails. | Planned |

### 5.5 Technology and hosting

| ID | Requirement | Status |
|---|---|---|
| TEC-1 | Plain HTML, CSS and JavaScript: no framework, build step, package manager or server-side code. | Built |
| TEC-2 | Works on GitHub Pages from the `main` branch and when `index.html` is opened directly from disk. | Built |
| TEC-3 | Classic `<script>` files only (no ES modules, no `fetch` of local files); data is stored as `.js` files. | Built |
| TEC-4 | Design tokens (colours, font, type sizes, radii, spacing) are CSS variables; the system font stack is used. | Built |
| TEC-5 | Icons are drawn for this project; no emojis or third-party icon sets without their licence. | Built |
| TEC-6 | No console errors. | Built |

## 6. Acceptance checklist for every change

- [ ] Patent-law facts checked against official sources and listed in `SRC`, the About page and `README.md`
- [ ] No references to companies, employers or internal systems (patent offices only as subject matter)
- [ ] All new or changed text in EN, DE and FR
- [ ] Keyboard, focus, contrast, chart table views and the 320 px layout still work
- [ ] Sample data and fictional people labelled as such
- [ ] Learners cannot open instructor or admin pages; the demo-mode label is visible
- [ ] All saved test cases pass on `#instructor/evals`
- [ ] Opens directly in a browser with no build step and no console errors

## 7. Planned (roadmap)

- Further patent system pathways, starting with the international (PCT) route (PATH-5)
- Interactive deadline calculator
- AI tutor based on retrieval over approved sources (TUT-5)
- AI coach behind a secure backend (AI-5)
- Learning-progress tracking via open e-learning standards (xAPI)
- Short video or animated explainers per lesson
