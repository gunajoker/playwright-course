# Playwright Course Website

Single-page marketing site for a live online Playwright (TypeScript) automation course, with tracks for freshers, manual testers and Selenium testers. Visitors read the syllabus and send an enquiry; the enquiry form (name, track, batch, optional note) opens WhatsApp with those details pre-filled; no email or phone is collected. Plain HTML, CSS and vanilla JavaScript, no build step. Brand: TestStage Academy (teststageacademy.com).

To view it, open `index.html` in a browser.

## Contents

| Item | What it is | Details |
|------|-----------|---------|
| `index.html`, `styles.css`, `script.js` | The website itself | Described below |
| [WEBSITE_AGENTS.md](WEBSITE_AGENTS.md) | Which AI agents help build the site and why | - |
| [.claude/](.claude/README.md) | Claude Code configuration, including the agents | [.claude/README.md](.claude/README.md) |

Site files in this folder:
- `index.html` - page structure and content; the testimonials section (`id="reviews"`) is commented out until real student quotes are pasted in
- `styles.css` - all styling and responsive rules
- `CNAME` - custom domain (teststageacademy.com) for GitHub Pages
- `script.js` - mobile menu, tabs, enquiry popup and form (name, track, batch, note sent via WhatsApp), WhatsApp links; set `FORM_ENDPOINT` (empty by default) to a Formspree URL to also POST each enquiry as a backup

## Docs rules

- Every folder has its own `README.md` listing its files and linking to its subfolders. Keep this root file short; detail lives in the folder READMEs.
- When files or folders change, update the affected README (the `docs-keeper` agent does this).
