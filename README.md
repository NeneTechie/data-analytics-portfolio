# Nene Perpetual Okogo — Data Analytics Portfolio

A recruiter-focused, responsive portfolio for Nene Perpetual Okogo, Data Analyst, Programme Coordinator, Analytics Trainer and Data Consultant in Abuja, Nigeria.

## Technologies

- HTML5 for accessible page structure and content
- CSS3 for responsive layouts, visual styling and motion preferences
- Vanilla JavaScript for the mobile menu, scroll reveals and current footer year

No framework, build step, paid package or server-side code is required. The Google Fonts stylesheet loads online; system fonts are used as a fallback.

## Website features

- Sections for profile, about, skills, professional experience, projects, education and certifications, services, and contact
- Two separate concurrent Global Wissen Consult appointments with the dates provided
- Five featured project detail dialogs covering commodity prices, logistics, healthcare visits, intercity transportation and sales analysis
- Project-specific findings, screenshots where available, resource links and transparent data limitations
- Responsive navigation and layouts for desktop, tablet and phone screens
- Keyboard focus styles, a skip link, semantic landmarks and reduced-motion support
- Clearly marked placeholders for unconfirmed contact, CV, education, Bizmarrow dates and project details

## Featured projects

The portfolio currently presents five selected projects:

1. [Global Commodity Price Analysis and Dashboard](projects/global-commodity-price-dashboard/README.md) — Excel and Python analysis, workbook, screenshots and documented data-quality checks.
2. [Streamline Logistics Solutions](https://github.com/NeneTechie/Streamline_Logistics-Solutions) — Excel logistics dashboard using 1,500 delivery orders.
3. [Hospital Patient Visit & Outcome Analysis](https://github.com/NeneTechie/Hospital-Patient-Analysis) — Power BI report and illustrative healthcare visit dataset.
4. [Intercity Bus Transportation Schedule Analysis](https://github.com/NeneTechie/Transportation-Schedule) — SQL queries, Power BI report and 200 schedule records.
5. [Sales Analysis Dashboard](https://github.com/NeneTechie/Sales-Analysis-DashBoard) — Excel dataset and supporting PowerPoint dashboard presentation.

The four projects hosted in separate repositories are linked directly from their project details. The Sales dashboard is a static visual in the PowerPoint presentation; it is not an interactive Excel dashboard. Healthcare data is illustrative, and the portfolio labels this limitation clearly.

## Folder structure

```text
Data-Analytics-Portfolio/
├── index.html
├── styles.css
├── script.js
├── README.md
├── assets/
│   └── README.md
└── projects/
    └── global-commodity-price-dashboard/
        ├── README.md
        ├── Global_Commodity_Price_Dashboard.xlsx
        └── screenshots/
```

Place an approved profile photo, CV PDF and other local media in `assets/`. Use descriptive file names. Replace the CV link and contact placeholders only after you have confirmed the details you want to publish.

## Preview locally

**Quick preview:** Open the project folder and double-click `index.html` to open it in a modern browser.

**Local web server (optional):** If Python is installed, open a terminal in the project folder and run:

```text
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C` in the terminal.

## Edit the website

- Edit text and links in `index.html` with a code editor such as Visual Studio Code or Notepad.
- Change colors, spacing, typography and responsive breakpoints in `styles.css`.
- Change menu and scroll behavior in `script.js`.
- Save your edits, then refresh the browser to see them.
- To add a project, copy one complete `<article class="project-card reveal">...</article>` inside the project grid in `index.html`, then add matching content to `detailContent` in `script.js`. Add screenshot files to the project folder and use verified relative paths. Keep planned work clearly labelled until the analysis is complete.
- To add a profile photo, place the image in `assets/` and replace the `.profile-placeholder` element in `index.html` with an `<img>` element and descriptive alt text. Add the CV PDF to `assets/` and change the Download CV button to point to it.

## Publish with GitHub Pages

This portfolio is connected to the public `NeneTechie/data-analytics-portfolio` repository and GitHub Pages. Commit and push changes to `main` to update the repository and the published site. The commodity-price case study and workbook are in `projects/global-commodity-price-dashboard/`.

Review placeholders and personal information before adding more public material. The repository and its GitHub Pages site are visible to anyone.

## Before sharing

- Add a professional photo and approved CV, if desired.
- Add verified findings and repository links as planned projects are completed. Other project previews remain illustrative until their analyses are ready.
- Add the confirmed email, LinkedIn, GitHub and phone/contact details you choose to share.
- Confirm Bizmarrow Technologies employment dates and responsibilities, education, and any certificate dates or links.
- Check the site on a phone and desktop after personalizing it.
