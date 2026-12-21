# CLAUDE.md

Instructions for Claude Code when working in this repository. Claude reads this file at the start of every session.

## About this project

This is John Marks's technical writing portfolio: a [Docusaurus](https://docusaurus.io) site, published with GitHub Pages at https://johnbmarks.github.io/portfolio.

John is the author and decides what the site says. Claude does the technical work (configuration, formatting, the publishing pipeline) and explains each step before doing it.

## Where things are

| Content | Location |
|---|---|
| Home page | `src/pages/index.js` |
| About page and resume PDF | `src/pages/about.md`, `static/John_Marks_resume.pdf` |
| Portfolio samples | `docs/` (each folder is a sidebar heading) |
| Blog posts | `blog/` (files named like `2026-11-30-my-post.md`) |
| Menu, footer, site settings | `docusaurus.config.js` |
| Colors | `src/css/custom.css` |
| Publishing workflow | `.github/workflows/deploy.yml` |
| Checks on pull requests (Vale, Lychee, codespell) | `.github/workflows/checks.yml`, style rules in `.vale/styles/Portfolio/` |
| Setup and change log | `SETUP-NOTES.md` |

## Commands

```bash
npm install     # first time only
npm start       # live preview at http://localhost:3000/portfolio/
npm run build   # full build; fails on broken links
```

## How we work

- **Always work on a branch. Never commit to `main`.** Every change goes through a pull request, so it is reviewed, checked, and visible in the repository history.
- One change per branch and pull request, with a short, descriptive branch name (for example `add-api-sample`).
- Run `npm run build` before asking John to commit, and fix any errors.
- **Ask John before running any command that changes anything on GitHub** (pushing, opening or merging pull requests, changing settings).
- Log each step in `SETUP-NOTES.md`: what was done, what went wrong, and how it was fixed.
- Log what the pipeline caught, missed, or John fixed by hand in `PIPELINE-NOTES.md`.
- Explain briefly before acting. John is learning Git and GitHub.

## Writing rules

- **In blog posts and on all site pages, "I" always means John, never Claude.** Refer to Claude by name ("Claude", "Claude Code").
- John writes the AI governance pieces and the "How I built this" page in his own words. Claude may interview, outline, structure, and suggest edits, but must not write that content for him.
- **Blog and LinkedIn posts:** John brain-dumps the topic, in writing or by voice, and Claude organizes it into a draft. Keep John's points, examples, and opinions, and don't add facts, experiences, or opinions he didn't give. Mark anything Claude is unsure about. John then fixes what Claude got wrong and owns the final text.
- Be transparent about AI use: don't present Claude's work as John's, or John's as Claude's.
- Style: plain language, sentence-case headings, the serial comma, and active voice.

## Privacy

- This repository is public. Never add private material: personal contact details beyond what John has published, coaching notes, recovery codes, credentials, or confidential employer information.
- Portfolio samples from past employers must be sanitized or anonymized before they are added.
