# Pipeline notes

Notes on the publishing pipeline for this site: how the checks work, and what they caught or missed. Raw material for blog posts and the "How I built this" page. For how the site was set up, see `SETUP-NOTES.md`.

## Deterministic vs Claude checks

To catch common issues before they are published, I have integrated a series of standard open source automated checks into my publication pipeline. As part of continuous integration (CI), the checks run automatically on every pull request, but I review the results before merging. The checks use three open source tools that run on GitHub:

- **Vale:** checks the lines a pull request adds against my style rules: a starter set of five rules, proposed by Claude and approved by me.
- **Lychee:** checks every web link in the repository's Markdown files. Links between pages on the site are already checked by the Docusaurus build.
- **codespell:** catches common misspellings in all files, using a built-in list of known misspellings.

These checks are deterministic, following exact, written-down rules, as opposed to Claude checks, where Claude reads text and makes a judgment. Deterministic checks give the same result every time, whereas with Claude checks, results may differ.

Deterministic checks are best for checking literal things such as spelling and broken links, whereas Claude is better suited to checking meaning. Deterministic checks are free and fast; Claude checks use tokens, which cost money.

## What the pipeline caught or missed

A running list. Each entry is a candidate for a new check or a new post.

- **28 Nov, first run:** Vale failed on my own setup notes. The rules table quoted the "wrong" words as examples (`Github`, `utilize`, `simply`), and Vale flagged them exactly as designed. It can't tell using a word from quoting it. Fix: show example words as code, which Vale skips.
- **28 Nov:** a table inside a numbered list displayed with text overlapping it. None of the three checks could see this. I caught it by looking at the page.
