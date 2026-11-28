# Prithivi Raja: Data Analyst Portfolio

A single-page portfolio built with plain HTML5, CSS3 and vanilla JavaScript. There are no frameworks, no build step and no external libraries, so it loads quickly and can be hosted on any static host (GitHub Pages, Netlify, Cloudflare Pages).

## Contents

- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [Add your resume](#add-your-resume)
- [Add real project screenshots](#add-real-project-screenshots)
- [Add or edit a project](#add-or-edit-a-project)
- [Complete the case studies](#complete-the-case-studies)
- [Deploy to GitHub Pages](#deploy-to-github-pages)
- [Design system](#design-system)
- [Testing performed](#testing-performed)

## Project structure

```text
portfolio/
├── index.html            All sections, SEO metadata and the icon sprite
├── css/
│   └── style.css         Design tokens (:root), components, breakpoints
├── js/
│   └── script.js         PROJECTS data array, filters, dialog, navigation, copy email
├── assets/
│   ├── images/           Project screenshots (placeholders at the moment)
│   │   ├── mysql-project.png
│   │   ├── powerbi-dashboard.png
│   │   ├── excel-dashboard.png
│   │   └── python-analysis.png
│   ├── icons/
│   └── resume.pdf        NOT included: add your own (see below)
└── README.md
```

## Run it locally

Open `index.html` in a browser, or serve the folder so that every feature behaves exactly as it will online:

```bash
cd portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

## Add your resume

1. Export your resume as a PDF.
2. Save it as `assets/resume.pdf`.

That is all. All three resume buttons (top bar, hero and contact section) download it as `Prithivi_Raja_Resume.pdf`.

Until the file exists, the buttons show a short message instead of a "file not found" page. Your browser console also logs one `404` for `resume.pdf` during that time. It disappears once the file is added.

## Add real project screenshots

The four files in `assets/images/` are clearly labelled placeholders. Replace each one with a real screenshot using the same file name:

- Use a 16:9 image, for example 1600 x 900 pixels. Cards crop to 16:9.
- Keep each file under about 300 KB (export as optimised PNG or WebP).
- If you use another file type, update the `image` field of that project in `js/script.js` and the `imageAlt` text.

Images are lazy-loaded.

## Add or edit a project

All project content lives in the `PROJECTS` array at the top of `js/script.js`. Cards, filters and case-study dialogs are generated from it, so adding a project does not touch the HTML or CSS.

```js
{
  id: 'my-new-project',            // unique, used for the case-study link
  title: 'Project title',
  filters: ['python'],             // any of: mysql, powerbi, excel, python
  tech: ['Python', 'Pandas'],      // labels shown on the card
  status: 'completed',             // or 'in-progress' (compact card, no repository link)
  description: 'One or two sentences.',
  highlights: ['Point one', 'Point two'],
  image: 'assets/images/my-new-project.png',
  imageAlt: 'Describe the screenshot',
  repositoryUrl: 'https://github.com/PrithiviRaja2003/my-new-project',
  details: [ /* case-study sections, see below */ ]
}
```

To publish the Python project when it is finished, change its `status` to `'completed'`, add `repositoryUrl`, `highlights` and `details`, and update the "3 Completed Analytics Projects" figure in the hero section of `index.html` to 4.

## Complete the case studies

Case studies are written only from facts that were provided: the project descriptions, and the real figures and design work of the Power BI report. The three repository READMEs could not be read while building this site, so some of the requested subsections are deliberately left out instead of being invented:

| Project | Sections present | Add from the repository README |
|---|---|---|
| SQL Data Warehouse | Overview, business problem, dataset, tools, architecture, implementation | Challenges and solutions, results and insights, screenshots, example queries |
| Sales & Customer Dashboard | All sections | Dashboard screenshots |
| Predictive Maintenance | Overview, business problem, tools, implementation | Dataset information, challenges, results and insights, screenshots |

To add a section, append an object to that project's `details` array:

```js
{ title: 'Results and insights', list: ['Finding one', 'Finding two'] }
```

Supported keys: `title`, `text` (array of paragraphs), `list` (array of strings, or `{ strong, text }` objects), and `flow` (an array of steps drawn as a data-flow row).

## Deploy to GitHub Pages

1. Create a repository (for example `portfolio`) and upload the contents of this folder to its root.
2. In the repository, open Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", select the `main` branch and the `/ (root)` folder, and save.
4. After a minute the site is live at `https://prithiviraja2003.github.io/portfolio/` (your GitHub user name, then the repository name). Check the exact address on the Pages settings screen.

All asset paths are relative, so the site works from a sub-folder URL without changes.

Optional: once the site has a public address, add an `og:image` tag (a 1200 x 630 image) and an `og:url` tag to the `<head>` of `index.html` for richer link previews.

## Design system

All values are defined once in `:root` at the top of `css/style.css`.

| Token | Value |
|---|---|
| Main background | `#0B1120` |
| Secondary background | `#111827` |
| Elevated cards | `#1E293B` |
| Primary text | `#F8FAFC` |
| Secondary text | `#94A3B8` |
| Accent | `#38BDF8` |
| Success / status | `#6EC28A` |

The font stack starts with Inter and falls back to the system sans-serif, so no font files are downloaded. To load Inter on every device, add a self-hosted font file and an `@font-face` rule.

## Testing performed

Tested in headless Chromium against a local server, at desktop (1366 x 768) and phone (390 x 844) sizes:

- No horizontal overflow at 360, 390, 414, 768, 1024, 1366 and 1920 px widths.
- Name, role, technologies, both buttons, social links and the four technology highlights are visible without scrolling at 1366 x 768.
- Project filters (All, MySQL, Power BI, Excel, Python) work without reloading.
- Case-study dialog opens from the cards and from the skills section, closes with the button, the backdrop and Escape, and returns focus to the button that opened it.
- Mobile menu opens, closes after a link is chosen, and closes with Escape.
- Active section highlighting follows the scroll position.
- Copy email puts the address on the clipboard and shows a message.
- All project images load; cards use a 16:9 ratio.
- No JavaScript errors.

Not tested: the external GitHub and LinkedIn pages (the links are present, but the destination pages were not opened), a real resume file, and real screenshots, because none were available.
