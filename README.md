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
- Five expandable project outlines with spaces for business problems, methods, findings, recommendations and GitHub URLs
- Responsive navigation and layouts for desktop, tablet and phone screens
- Keyboard focus styles, a skip link, semantic landmarks and reduced-motion support
- Clearly marked placeholders for unconfirmed contact, CV, education, Bizmarrow dates and project details

## Folder structure

```text
Data-Analytics-Portfolio/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── README.md
```

Place an approved profile photo, CV PDF, project screenshots and any other local media in `assets/`. Use descriptive file names. Before making the site public, replace the CV link and the email, LinkedIn and GitHub placeholders with confirmed details.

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
- To add a project, copy one complete `<article class="project-card reveal">...</article>` inside the project grid in `index.html`. Update the title, summary, tool label and each field inside its `<details>` element. Replace the repository placeholder with the real GitHub URL only after it exists.
- To add a profile photo, place the image in `assets/` and replace the `.profile-placeholder` element in `index.html` with an `<img>` element and descriptive alt text. Add the CV PDF to `assets/` and change the Download CV button to point to it.

## Publish with GitHub Pages

These steps publish the site publicly. The project has a local Git repository; no GitHub repository or public site has been created yet.

1. Create a GitHub account if you do not already have one, then create a new repository. A clear name such as `nene-okogo-portfolio` works well. Choose **Public** if you want to use the free GitHub Pages option.
2. In the new repository, choose **Add file → Upload files** and upload `index.html`, `styles.css`, `script.js`, `README.md`, and the `assets` folder (including the files you intend to publish).
3. Select **Commit changes** to save the files to the repository.
4. Open the repository’s **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/(root)` folder, then save.
5. GitHub will show the Pages address on the Settings → Pages screen after deployment finishes. Open it to check the live site.
6. When you update the site, upload or edit the changed files and commit them. GitHub Pages republishes the changes from the selected branch.

Review every placeholder and any personal information carefully before making the repository public. A public repository and GitHub Pages site can be viewed by anyone.

## Before sharing

- Add a professional photo and approved CV, if desired.
- Add verified project data, screenshots, findings and recommendations; the current previews are illustrative only.
- Add the confirmed email, LinkedIn, GitHub and phone/contact details you choose to share.
- Confirm Bizmarrow Technologies employment dates and responsibilities, education, and any certificate dates or links.
- Check the site on a phone and desktop after personalizing it.
