# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Anyone preparing for a job interview, equally: students and freshers facing campus placements and first interviews, and working professionals switching jobs, across technical and non-technical roles. The sample content and date formats point to job seekers in India. They arrive with a resume and an upcoming interview, and want to know what they will be asked and how to answer it well.

A second audience reads the live site as a portfolio piece: recruiters and hiring managers judging the author's engineering and design work.

## Product Purpose

InterviewPrep AI turns a resume into the interview a recruiter would actually run. It reads the resume, predicts personalized questions across 10 categories and 4 difficulty levels, writes a coached sample answer for each (why it is asked, key points, mistakes to avoid, likely follow-ups), matches the resume against a job description, and runs one-question-at-a-time mock interviews with scores and an improved answer.

Success: a visitor goes from resume to a practised, scored answer set in one sitting, and a portfolio reviewer sees a product that is both genuinely useful and well crafted.

## Positioning

Questions are built from the candidate's own resume (named projects, metrics, employers), not generic lists. Sample answers never invent experience: anything the resume does not support appears as a highlighted `[ADD: ...]` placeholder for the candidate to fill in.

## Operating Context

- Single-page React app (Vite, Tailwind, React Router with hash routing), deployed to GitHub Pages as a static, demo-only build (`VITE_DEMO_ONLY=true`): template questions and rule-based scoring run entirely in the browser; nothing is uploaded.
- Run locally with an Express server and a Claude API key, the same app uses Claude for analysis, generation and evaluation.
- All user data (resume, question sets, bookmarks, mock interviews) lives in the browser's local storage, with JSON backup import/export.
- Flow: Landing → Upload resume (PDF, DOCX, TXT or paste; or sample) → Generate (role, company, job description, categories, difficulty, count) → Question set → Mock interview → Report. Plus Dashboard, Saved, History, Settings. PDF export for question sets and reports.

## Capabilities and Constraints

- Must keep every existing feature, route and data shape working, including localStorage compatibility with saved data.
- The static GitHub Pages build has no backend; copy must not claim AI is running there.
- Must work on phones and desktops.

## Brand Commitments

Name "InterviewPrep AI" is the current name; the owner allows visual changes to name treatment, logo and colours where they are better than now. No visual element is fixed.

## Evidence on Hand

- Sample candidate data (fictional "Aarav Mehta" resume, analysis and target job "Senior Frontend Engineer at Nimbus Pay") in `src/lib/sampleData.js`, used by "Try a Demo".
- No real users, testimonials, ratings, customer logos, usage numbers or press exist. None may be invented.

## Product Principles

1. Personal over generic: every screen should feel built from this candidate's resume.
2. Honest by construction: never invent experience, results or claims; gaps are shown, not hidden.
3. Practice, not just reading: the path always leads toward answering and getting feedback.
4. Private by default: the candidate's data stays in their browser.

## Accessibility & Inclusion

No product-specific standard set. Users include students on mid-range phones, so mobile performance and readable contrast matter.
