# Personal Portfolio: Mao Miguel V. Arcebuche

Academic project: "Create a basic website - Personal Portfolio."
Built with semantic HTML5, CSS3 (custom properties, Grid/Flexbox, print stylesheet) and vanilla JavaScript (ES6+). No frameworks or build step.

## Folder structure

```
portfolio/
├── index.html          structure, metadata, landmarks
├── css/styles.css      design tokens, layout, responsive rules, print styles
├── js/app.js           PROJECTS data, filter/inspector, menu, copy-email
├── assets/             favicon.svg, og-image.png, mao-miguel.jpg
├── docs/README.md      this file
└── web.config          optional, IIS only
```

## How to run

Open `index.html` in Edge, Chrome, or Brave. No server is needed.

## Editing content

All project content lives in the `PROJECTS` array at the top of `js/app.js`.
Replace the `[PLACEHOLDER]` and `[X]` text, then set `placeholder: false` to remove the badge. The timeline, About text and capabilities are in `index.html`.

## Design rationale

1. **The hero names the role immediately.** A reviewer should learn who I am, what I do and that I am available without scrolling.
2. **Project cards foreground evidence.** Each card states the problem, constraints, key technical decision, contribution, result and lesson, so judgment is visible and not only the output.
3. **Restrained styling.** One palette, flat blocks with crisp borders, and motion only in response to user actions keep attention on content and keep the page fast and accessible.

## Color palette and contrast

Palette: forest green and sage, with one yellow accent. `--ink` is the only text color; `--line` is used for borders only; `--accent` is only a fill behind ink text.

| Use | Pair | Contrast ratio |
|---|---|---|
| body text on page | `#14301F` on `#F2F5EE` | 13.0:1 |
| text on cards / alt sections | `#14301F` on `#D5E3CF` | 10.7:1 |
| text on yellow tags | `#14301F` on `#F2C230` | 8.5:1 |
| text on dark buttons | `#F2F5EE` on `#14301F` | 13.0:1 |
| borders on page (non-text, needs 3:1) | `#3E6B52` on `#F2F5EE` | 5.6:1 |
| borders on cards (non-text, needs 3:1) | `#3E6B52` on `#D5E3CF` | 4.6:1 |

Ratios computed with the WCAG 2.x relative-luminance formula. Text needs 4.5:1 (AA); non-text UI borders need 3:1.

## Accessibility features

- Semantic landmarks, one `<h1>`, ordered headings, `aria-labelledby` on sections
- Skip link and visible `:focus-visible` outlines
- Keyboard-operable filter and view buttons using `aria-pressed`
- Live regions (`role="status"`) for filter results and copy-email feedback
- `prefers-reduced-motion` disables all transitions
- 44px minimum touch targets; SVG diagrams have text labels and captions
- No-JavaScript fallback: navigation stays visible and a notice explains the project area

## Test log (fill in as you test)

| Test | How | Result |
|---|---|---|
| Layout at 360px, 768px, 1280px | DevTools device toolbar (F12, Ctrl+Shift+M) | |
| No horizontal scroll at 320px | DevTools at 320px wide | |
| Keyboard only | Tab through every control; Enter/Space on buttons; Esc closes the menu | |
| Filter and view toggle | All 4 filters x 2 views | |
| Copy email | Click, check status text, paste elsewhere | |
| Reduced motion | DevTools > Rendering > Emulate prefers-reduced-motion | |
| Print | Ctrl+P, check 1-2 pages, nav and buttons hidden | |
| Lighthouse | DevTools > Lighthouse: Accessibility, SEO, Best Practices | |
| Browsers | Edge, Chrome, Brave | |
| HTML validity | validator.w3.org (paste or upload index.html) | |

## Optional IIS deployment

1. Turn on IIS: Windows Features > Internet Information Services.
2. Copy the whole folder to `C:\inetpub\wwwroot\portfolio`.
3. Open `http://localhost/portfolio/` in a browser.
4. If the page is not found, open IIS Manager, right-click the `portfolio` folder, and choose Convert to Application.

All asset paths are relative, so the site works in a subfolder. For social previews to work on a public host, change the `og:image` value in `index.html` to a full URL.

## Content still to finalize

- Project case-study results and links (`PROJECTS` in `js/app.js`)
- Cite the official Quezon City ordinance in the calorie-database case study
- Timeline entries for coursework and exploratory studies
- About paragraph
- Proof for event results (certificates currently show attendance/participation)
