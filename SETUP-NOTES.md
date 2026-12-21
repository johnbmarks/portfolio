# Portfolio site setup notes

A running log of how this portfolio site was set up: each step, any errors, and how they were fixed.

**Goal:** a free portfolio site built with Docusaurus, stored in a public GitHub repository, and published with GitHub Pages.

**Planned site address:** https://johnbmarks.github.io/portfolio

## Decisions

| Decision | Choice |
|---|---|
| GitHub account | `JohnBMarks` |
| Repository | New public repository named `portfolio` (start fresh; old local test repositories are not used) |
| License | MIT, copyright holder John Marks |
| Sign-in method | GitHub CLI (`gh auth login`) through the browser. No pasted tokens. |
| Day-to-day commits and pushes | GitHub Desktop (visual app) |
| Site generator | Docusaurus |
| Pages | Home, About, Resume, Portfolio, Blog (empty) |

## To do later

- Write a short summary of the tools (Terminal, Git, Node.js/npm, GitHub CLI, GitHub Desktop, github.com, GitHub Pages, Docusaurus): what each one does and how they connect, probably with a diagram.

## Log

### Step 0: Check what is installed (2026-11-22)

Checked the Mac for the tools this project needs. Nothing was changed.

| Tool | What it is for | Status |
|---|---|---|
| Git | Tracks versions of files | Installed (2.54.0) |
| Node.js and npm | Runs Docusaurus | **Not installed** |
| GitHub CLI (`gh`) | Signs in to GitHub, creates the repository, turns on Pages | **Not installed** |
| GitHub Desktop | Visual app for commits and pushes | **Not installed** |
| Homebrew | Optional Mac package manager | Not installed (not needed) |

**Next:** install Node.js, GitHub CLI, and GitHub Desktop from their official sites.

### Step 1: Install Node.js (2026-11-22)

Downloaded the **macOS Installer (.pkg)** for Node.js v26.13.1 LTS (ARM64, for Apple Silicon) from https://nodejs.org/en/download using Chrome, and installed it to Macintosh HD with the default settings.

**Result:** `node --version` shows v26.13.1 and `npm --version` shows 11.20.0.

**Problems and fixes:**

| Problem | Cause | Fix |
|---|---|---|
| The .pkg file didn't appear in Downloads after clicking the button. | Chrome held the download and showed "Needs permission to download". | Allowed the download in Chrome and saved it to the Downloads folder. |
| After the first attempt, Node.js still wasn't found. | The installer hadn't finished (no install record on the Mac). | Double-clicked the .pkg in Downloads again and ran it through to "The installation was completed successfully". |

**Tip:** skip the nvm commands at the top of the Node.js download page. The .pkg installer is simpler for this project.

### Step 2: Install GitHub CLI (2026-11-22)

Downloaded `gh_2.105.0_macOS_universal.pkg` from https://github.com/cli/cli/releases/latest (under **Assets**) and installed it.

**Result:** `gh --version` shows 2.105.0, installed at `/usr/local/bin/gh`.

**Problems and fixes:**

| Problem | Cause | Fix |
|---|---|---|
| The **Download for macOS → Download binary** option on cli.github.com gave `gh_2.105.0_macOS_amd64.zip`. | That file is the bare program for **Intel** Macs, not an installer. This Mac is Apple Silicon (ARM64). | Deleted the .zip and folder. Downloaded the `_macOS_universal.pkg` installer from the GitHub releases page instead. |
| macOS refused to open the .pkg: "Apple could not verify … is free of malware". | The installer isn't signed by Apple (`pkgutil --check-signature` showed "no signature"). | Checked that the file's SHA-256 fingerprint matched GitHub's official `gh_2.105.0_checksums.txt` (it did: `82c23144…a16655`). Then clicked **Done** on the warning and used **System Settings → Privacy & Security → Open Anyway** for this one file. |

**Lesson (GitHub CLI):** on a Mac, look for a `.pkg` file. "Universal" works on both Apple Silicon and Intel; `amd64` is Intel only. Before overriding a macOS warning, check the file against the publisher's official checksum.

### Step 3: Install GitHub Desktop (2026-11-22)

Downloaded `GitHubDesktop-arm64.zip` (the Apple Silicon version) from https://desktop.github.com, unzipped it, moved **GitHub Desktop** into **Applications**, and signed in with the existing `johnbmarks` account.

**Result:** GitHub Desktop opens to "Let's get started!" and shows the `johnbmarks` account (no repositories yet). Git's name is set to John Marks.

**Problems and fixes:**

| Problem | Cause | Fix |
|---|---|---|
| Two copies appeared in Downloads: "GitHub Desktop" and "GitHub Desktop 2". | The .zip was opened twice. | Checked that both were signed by GitHub and checked by Apple. Moved one copy into Applications and deleted the extra copy and the .zip. |

**Notes:**
- GitHub Desktop isn't a different version of github.com. It's a Mac app for the copy of your files on your Mac, which uploads (pushes) your changes to github.com.
- Run apps from **Applications**, not Downloads, so they update properly.

### Step 4: Sign in to the GitHub CLI (2026-11-22)

Ran `gh auth login` in the terminal and chose **GitHub.com → Login with a web browser**. Entered the one-time code on github.com and clicked **Authorize**. The browser showed "Congratulations, you're all set!"

**Result:** `gh auth status` shows the CLI logged in as `johnbmarks`, with the login stored in the macOS Keychain and HTTPS for Git. Permissions granted: `repo`, `workflow`, `read:org`, `gist`.

**Problems and fixes:**

| Problem | Cause | Fix |
|---|---|---|
| The CLI didn't ask "Authenticate Git with your GitHub credentials?", so Git wasn't set up to use the login. | Newer `gh` versions skip that question in this flow. | Ran `gh auth setup-git`, which tells Git to get the GitHub login from the CLI. This changed only a local Git setting. |

**Note:** Terminal is the window where you type commands. A CLI (command-line interface) is a program you run in it, such as `git`, `npm`, or `gh`.

### Step 5: Keep my email private (2026-11-22)

Because the repository will be public, anyone can see the email address recorded in each commit.

- On github.com, went to **Settings → Emails** and turned on **Keep my email addresses private**.
- Set Git on the Mac to use the GitHub noreply address: `git config --global user.email "<id>+johnbmarks@users.noreply.github.com"`.

**Result:** commits are now made as John Marks with the noreply address. They still link to the `johnbmarks` profile, but the real email isn't shown.

**Notes:**
- The noreply address isn't a mailbox. It's just a label that links commits to the GitHub account. GitHub notifications still go to the account's main email.
- **Why public:** on a free account, GitHub Pages only publishes from public repositories. A public repository also shows hiring managers a docs-as-code workflow. Never commit confidential or employer-owned material.
- Optional: once Git uses the noreply address, **Block command line pushes that expose my email** can also be turned on in **Settings → Emails**.

### Step 6: Create the local repository (2026-11-22)

**Location:** `/Users/johnmarks/GitHub/portfolio` (the `GitHub` folder in the home folder).

**Why not Documents:** Desktop and Documents on this Mac sync to iCloud. iCloud and Git don't mix well: iCloud can create duplicate "file 2" copies, remove local files to save space, and try to upload the tens of thousands of files in `node_modules`. GitHub is already the backup, so the repository lives outside iCloud.

**What was done:**
1. Created the folder and ran `git init -b main` to make it a Git repository with a branch named `main`.
2. Added `LICENSE` (MIT, copyright 2026 John Marks), `README.md` (the repository's front page on GitHub), and `.gitignore` (files Git should skip, such as `node_modules/` and `build/`).
3. Moved this `SETUP-NOTES.md` into the repository.
4. Made the first commit.

**Note:** the repository will be public. Before committing, check files for private details such as personal email addresses or confidential employer material.

### Step 7: Create the GitHub repository (2026-11-22)

Ran this from the `portfolio` folder:

```bash
gh repo create portfolio --public --source . --remote origin --push --description "John Marks – technical writing portfolio"
```

It created a public repository at https://github.com/johnbmarks/portfolio, linked the local folder to it under the name `origin`, and pushed (uploaded) the first commit on the `main` branch.

**Result:** the repository is public. The local `main` branch is linked to `origin/main` and up to date.

**Notes:**
- **Public means read-only for others.** People can view, copy (fork), or suggest changes (pull requests), but only the account owner can change the repository. Nothing on GitHub can reach the Mac. Changes only come down when you choose **Fetch** or **Pull**.
- **Backup:** every push stores the files and their full history on GitHub. Push often, because anything not pushed exists only on the Mac.
- GitHub can take a few minutes to recognize the MIT license and show it in the repository sidebar.

### Step 8: Set up Docusaurus (2026-11-22)

**What was done:**
1. Generated a starter "classic" Docusaurus site (version 3.10.2) with `npx create-docusaurus@latest site classic --javascript`. The tool only works in an empty folder, so it ran in a temporary folder.
2. Copied only the needed files into `portfolio` (`package.json`, styles, favicon) and left the sample tutorial pages, blog posts, and dinosaur images behind.
3. Set up `docusaurus.config.js` for https://johnbmarks.github.io/portfolio/ (`url`, `baseUrl: '/portfolio/'`, `organizationName: 'johnbmarks'`, `projectName: 'portfolio'`), plus the menu bar and footer.
4. Created the pages:
   - **Home** (`src/pages/index.js`): name, draft thesis statement, buttons, three highlight boxes.
   - **About** (`src/pages/about.md`) and **Resume** (`src/pages/resume.md`): placeholder text with "To do" boxes.
   - **Portfolio** (`docs/`): an overview page plus four sidebar headings (Developer documentation, Processes and standards, AI governance, UX and microcopy), each with a placeholder page.
   - **Blog** (`blog/`): no posts yet. `authors.yml` is ready for the first post.
5. Ran `npm install` and `npm run build`. The build succeeded with no broken links.
6. Previewed every page locally at http://localhost:3000/portfolio/.

**Problems and fixes:**

| Problem | Cause | Fix |
|---|---|---|
| A cleanup command (`rm -rf docs/*`) was blocked by Claude Code's safety check. | The check stops deletions it can't fully verify. | Didn't delete anything. Copied only the wanted files into the repository instead. |
| The preview panel didn't start the server (no output, nothing on port 3000). | The preview runner couldn't launch the npm or Node command. | Started the server directly (`node node_modules/@docusaurus/core/bin/docusaurus.mjs start`) and pointed the preview at http://localhost:3000. |
| The **Resume** button on the home page was hard to read (dark text on blue). | The default button style didn't suit the blue banner. | Added a white outline style (`outlineButton`) in `src/pages/index.module.css`. |
| `npm install` printed warnings about vulnerabilities and "install scripts not yet covered". | Routine for build tools. They only affect tools on the Mac, not the published site. | No action. **Don't run `npm audit fix --force`**, which can break Docusaurus. |

**Content note:** the Home and About pages use the draft thesis statement from coaching. Replace it once it's final.

### Step 9: Turn on GitHub Pages (2026-11-22)

**What was done:**
1. Added `.github/workflows/deploy.yml`, a GitHub Actions workflow. On every push to `main`, GitHub installs Docusaurus on its own computer, builds the site, and publishes it.
2. Turned on GitHub Pages with the workflow as its source:

   ```bash
   gh api -X POST repos/johnbmarks/portfolio/pages -f build_type=workflow
   ```

   To do this by hand instead: on github.com, open **portfolio → Settings → Pages** and set **Source** to **GitHub Actions**.

**Result:** Pages is on, with the address https://johnbmarks.github.io/portfolio/. The site appears after the first push.

**Notes:**
- Pages had to be turned on **before** the first push. Otherwise the first publishing run would have failed.
- Pages is free for public repositories. To take the site offline, turn Pages off in **Settings → Pages**.
- Only text files are pushed. `node_modules/` and `build/` stay on the Mac. GitHub downloads its own copy of Docusaurus from `package.json`.

### Step 10: First publish (2026-11-22)

Added the repository to GitHub Desktop (**Add an Existing Repository from your Local Drive** → `~/GitHub/portfolio`) and clicked **Push origin** to upload 4 commits.

**Result:** the push started the **Deploy to GitHub Pages** workflow (build 57 s, deploy 10 s). The site is live at **https://johnbmarks.github.io/portfolio/**. Home, Portfolio, Resume, About, and Blog all load.

**Notes:**
- You can watch each publish on github.com under **portfolio → Actions**: a yellow dot means running, a green tick means published, a red cross means failed.
- The run showed warnings that "Node.js 20 is deprecated" for the GitHub-provided actions. They're harmless for now (GitHub runs them on a newer Node.js automatically). Updating the action versions in `deploy.yml` later will clear them.
- The "Summary" box in GitHub Desktop is only for new, uncommitted changes. When it says "No local changes", there's nothing to commit.
- Keep private files (such as GitHub recovery codes) out of the `portfolio` folder. Anything inside it can be published.

### Step 11: First pull request — site quick fixes (2026-11-26)

From Diana's session 3 homework (task 1, site fixes, done as the first pull request in task 2).

**What was done**, on a new branch `site-quick-fixes` instead of `main`:
1. **Menu order:** About · Portfolio · Resume · Blog (the same order in the footer).
2. **Favicon:** replaced the Docusaurus dinosaur (`static/img/favicon.ico`, deleted) with white "JM" initials on the site's dark blue (`static/img/favicon.svg`).
3. **"To do" notes:** removed all seven. About and Resume keep the draft thesis sentence plus a "coming soon" line. The Portfolio overview lists the samples that are coming. Each sample page has a one-line "coming soon".
4. Built the site (no broken links) and checked it in the local preview.

**Why a branch:** changes on a branch don't reach the live site until a pull request is reviewed and merged into `main`. This is how a documentation team works, and later the pipeline's checks will run on each pull request.

**Result:** pull request #1 was merged on github.com on 2026-11-26, the branch was deleted, and the site redeployed with the changes.

### Step 12: Project instructions for Claude — CLAUDE.md (2026-11-28)

From Diana's session 3 homework (task 2: Claude setup). Second pull request.

**What was done:**
1. In GitHub Desktop: switched to `main` (already up to date), deleted the old local `site-quick-fixes` branch, and created a new branch `add-claude-md`. John created the branch himself this time.
2. Added `CLAUDE.md` at the top of the repository. Claude Code reads this file at the start of every session in this folder, so the rules apply every time without being repeated. It covers what the site is, where things are, commands, how we work (always a branch and a pull request, never commit to `main`), writing rules ("I" always means John, never Claude), and privacy.

**Notes:**
- Without `CLAUDE.md`, each new Claude session starts with no knowledge of the project's rules.
- This file is public on purpose. It shows how I set rules for an AI tool, which is part of AI governance.
- Personal preferences that apply to all projects belong in a private file on the Mac (`~/.claude/CLAUDE.md`), not here.

**Result:** pull request #2 was merged on 2026-11-28 and its branch deleted.

### Step 13: Checks on every pull request — the pipeline (2026-11-28)

From Diana's session 3 homework (task 4: minimum viable pipeline). Third pull request, on the branch `add-pipeline`.

**What was done:**
1. Added `.github/workflows/checks.yml`, a GitHub Actions workflow that runs three checks on every pull request into `main`:
   - **Vale** (style): checks the lines a pull request adds against my style rules.
   - **Lychee** (links): checks every web link in the Markdown files. Links between pages on the site are already checked by the Docusaurus build.
   - **codespell** (spelling): catches common misspellings in all files.
2. Added `.vale.ini` (Vale's settings) and five Vale rules in `.vale/styles/Portfolio/`, one file each, matching the style rules in `CLAUDE.md` (see the table below).
3. Merged pull request #2 first. Both branches added an entry at the end of this file, so merging them separately would have caused a merge conflict.

**The five Vale rules:**

| Rule | What it flags | Level |
|---|---|---|
| Headings | Headings that aren't in sentence case | Warning |
| ProductNames | `Github`, `Linkedin`, `Javascript` | Error |
| SimpleWords | `utilize`, `leverage`, `in order to` | Warning |
| SerialComma | A list with no comma before the last "and" or "or" | Warning |
| Dismissive | `simply`, `obviously`, `easy` | Warning |

**Notes:**
- Results appear on each pull request under **Checks**. Warnings show as notes. Only errors (and broken links or misspellings) turn a check red. A red check doesn't block merging; I decide what to do.
- These are **deterministic** checks: the same text gives the same result every time, and they're free. They can't judge meaning. Checks that need judgment (for example, "does this page describe how AI was used accurately?") need Claude, which costs tokens and can vary.
- Vale, Lychee, and codespell aren't installed on my Mac. They run only on GitHub, so this pull request is their first test.

**First run, and the first fix:**
- Lychee and codespell passed. Vale failed with 3 errors and 6 warnings, all in the Step 13 table above. The table quoted the "wrong" words as examples of what each rule catches, and Vale flagged them exactly as designed. This is a well-known problem for style checkers: they can't tell the difference between using a word and quoting it.
- **Fix:** formatted the example words as code (with backticks). Vale skips code, and it's the usual way to show a literal word in documentation anyway.
- Vale's result also appeared twice in the list of checks (once as "Style (Vale)" and once as "vale"). Changed how it reports (`reporter: github-pr-annotations`), so it appears once, with its notes shown next to the lines in **Files changed**.
- Allowed a capital letter after a dash in headings, as well as after a colon, because the README title ("John Marks – Technical writing portfolio") was flagged.

### Step 14: First two real samples (2026-12-02)

1. Agreed a simple rule for samples: a file is ready to publish only when it's saved directly in its company folder in `Professional portfolio` on my Mac. Drafts stay in Google Docs, and anything else goes in a "Not for publication" subfolder.
2. Saved the unfinished Axonius sample with a local commit on its own branch (`add-axonius-sample`), so it didn't follow me to the new branch. It isn't on GitHub yet.
3. Created the branch `add-review-guide-and-gsi-api` from `main` in GitHub Desktop.
4. Claude copied two samples into the site, adding only the page settings at the top (title, sidebar position, description). The text is unchanged.
   - `docs/developer-docs/gsi-password-cracking-api.md`: Gemini APU password cracking API (GSI Technology)
   - `docs/processes-standards/documentation-review-guide.md`: Technical documentation creation and review guide
5. Removed the two "coming soon" placeholder pages they replace, and the matching lines on the Portfolio landing page.
6. Renamed the sidebar heading "Processes and standards" to "Documentation standards and processes", one of the six headings agreed on 29 Nov.

**Note:** in GitHub Desktop, the Commit button looked pale, but it had already worked. The bottom-left corner said "Committed just now". Check there before clicking again.

### Step 15: Pipeline notes and drafting posts (2026-12-04)

1. Moved my pipeline notes into the repository as `PIPELINE-NOTES.md`, so how I built the site is part of the portfolio. Until now they were in a private folder.
2. Changed how blog and LinkedIn posts are drafted: I brain-dump the topic, Claude organizes it into a draft, and I fix what it got wrong. The AI governance pieces and the "How I built this" page stay in my own words. The rule is in `CLAUDE.md`.
3. Added a rule to `CLAUDE.md`: log what the pipeline catches or misses in `PIPELINE-NOTES.md`.

### Step 16: Axonius sample (2026-11-29 and 2026-12-10)

On the branch `add-axonius-sample`. Started on 29 Nov as the first sample, then set aside until I wrote its introduction.

**What was done:**
1. Added a new Portfolio category, **Product documentation** (`docs/product-docs/`), second in the sidebar after Developer documentation. The other categories moved down one place.
2. Added the sample `docs/product-docs/axonius-getting-started.md`: my getting-started guide to Axonius SaaS Management, converted from my PDF writing sample. The text is unchanged. The "Visit …" links at the end of each module section were removed, because they pointed into the Axonius product and would be broken links here.
3. Used only the PDF. The other files in my Axonius folder (screenshots, statement of work, style guides, and internal documents) stay private.

**Problem:** the Step 13 table fix from 28 Nov wasn't in the merged version. The table was still inside the numbered list, so it displayed with overlapping text.
- **Cause:** `SETUP-NOTES.md` was open in a Markdown editor on my Mac while Claude edited it. The editor later saved its older copy over the fix, before the commit.
- **Fix:** moved the table out of the list again, in this pull request.
- **Lesson:** close a file in other apps before Claude edits it, or don't save it there afterwards.

**Bringing the branch up to date (10 Dec):** the branch was older than pull requests #4 and #5, so Claude merged `main` into it on my Mac. Two files had been changed on both branches, which Git calls a conflict:
- `SETUP-NOTES.md`: both branches had added a step at the end. Kept both, and renumbered this step from 14 to 16.
- `docs/processes-standards/_category_.json`: kept the new name from `main`, "Documentation standards and processes", in fourth place, after Product documentation.

### Step 17: GSI Elasticsearch brief, excerpt (2026-12-16)

On the branch `add-elasticsearch-brief`.

1. Added a new Portfolio category, **White papers and technical briefs** (`docs/white-papers/`), after Product documentation. The categories below it moved down one place.
2. Added `docs/white-papers/gsi-elasticsearch-brief.md`, converted from the PDF. The original is marked "Proprietary". GSI published it on its website, but the PDF link no longer works, so the page links to a GSI article about the same plugin. I decided to publish an excerpt only, with credit to GSI.
3. Left out both benchmark sections and the contact details.
4. Claude suggested and made small language fixes: a misspelling, punctuation, agreement, and "builds on" instead of "leverages". I then revised the introduction to the sample and reworded parts of the text myself.

### Step 18: Resume PDF (2026-12-16 and 2026-12-17)

1. Added my resume as a PDF, `static/John_Marks_resume.pdf`, and linked to it from `src/pages/resume.md` (pull request #8). I made the changes and published them myself.
2. Replaced the PDF to fix its hidden title, which browsers can show in the tab (pull request #9). The first PDF still had the name of my working copy.
3. Replaced the PDF with a one-page version, on the branch `update-resume`.

**To update the resume:** in Google Docs, name the document `John_Marks_resume`, then choose **File › Download › PDF Document (.pdf)**. Replace the file in `static/` and keep the same file name, so that the Resume links still work. Leave the phone number out, because the repository is public.

### Step 19: About page and new design (2026-12-17 and 2026-12-21)

On the branch `redesign-and-about`.

1. **About page:** I wrote most of the text. Claude drafted the opening from my resume, suggested the headings, made small edits (serial commas and US spelling), and added contact links.
2. **Home page:** replaced the three general boxes with a "Selected work" list that links to the published samples. New colors and a larger introduction.
3. **Whole site:** new fonts (Archivo for headings, Source Sans for text), installed as packages so that they load from my site and not from another company's server. Tables scroll sideways on phones.
4. **Resume page:** the download link is now a button.
5. **Portfolio overview:** now lists the published samples.
6. **Link check:** Lychee now skips LinkedIn links, because LinkedIn blocks automated checks (error 999) even when the link works.

**Problem:** the build failed with broken links from the home page to the samples.
- **Cause:** the site address already starts with `/portfolio`, and so does the Portfolio section. Docusaurus treated `/portfolio/...` as the full address.
- **Fix:** home page links to samples start with `/portfolio/portfolio/`.

### Step 20: Home and Portfolio pages (2026-12-21)

On the branch `home-and-portfolio-pages`.

1. **Home page:** new banner with the tagline from my LinkedIn banner (I left out the topics, because they looked like menu links), then a short section on what I do and how the site works. The structure follows a showcase site I learned from; the text is my own site's.
2. **Portfolio page:** now a simple list of links under small headings, without the sidebar. The sidebar still appears on each sample.
3. **Whole site:** headings are smaller. Claude first tried the beige and brown of my LinkedIn banner, but the text was hard to read, so I went back to blue and yellow (see point 9 for the final colors).
4. **About page:** new section headings, updated text, and removed the LinkedIn and GitHub links, which are in the footer of every page.
5. **`static/llms.txt`:** a short list of the main pages for AI agents, in the format proposed at llmstxt.org. If I add or move a sample, this file needs updating too.
6. **Error and fix:** the Portfolio links in the menu and footer, and the "See my work" button, opened the home page. Docusaurus treats `/portfolio` as the home address, because the site itself is published at `/portfolio/`. The links now use the full address, `/portfolio/portfolio`.
7. **Text and layout:** updated the wording on the home and About pages, and gave the Portfolio page a centered column with closer spacing.
8. **Smaller changes:** made the home page banner shorter and centered its content, and gave the About page a clearer description for search results, plus links to my portfolio and resume.
9. **Colors:** the home page banner and the footer are now cream (`#f5ead3`) with dark blue text. In dark mode they stay dark blue. The colors are the `--site-banner` settings in `src/css/custom.css`.
10. **Error and fix:** after switching from dark to light mode, the page background could stay dark behind dark text. The light theme didn't set a background color, so I set it to white in `src/css/custom.css`.
11. **Footer:** now one short row of links, without the "Site" and "Elsewhere" headings.
12. **Resume:** the Resume links in the menu, footer, and About page now open the PDF in a new tab. I removed the Resume page. The old address, `/portfolio/resume`, sends visitors to the PDF (`static/resume.html`).
