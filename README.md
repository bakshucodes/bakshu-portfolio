# Shaik Alla Basha — Personal Portfolio (`bakshu-portfolio`)

A modern, responsive personal portfolio website built with semantic HTML5, CSS3, and vanilla JavaScript. Designed to showcase my profile, education, technical skills, internship experience, projects, certifications, and contact information.

**Live Portfolio URL (GitHub Pages):** [https://bakshucodes.github.io/bakshu-portfolio/](https://bakshucodes.github.io/bakshu-portfolio/)

## Project Structure

```text
.
├── index.html                  # Semantic single-page portfolio markup
├── style.css                   # Mobile-first responsive dark theme styles
├── script.js                   # Navigation, scroll spy, filters, modal, & contact workflow
├── README.md                   # Documentation & GitHub Pages setup guide
├── .nojekyll                   # Serves static files directly on GitHub Pages
└── assets/
    ├── favicon.svg             # SAB monogram SVG icon
    └── profile-placeholder.svg # Profile image placeholder (replace with headshot)
```

## Sections Included

1. **Home** — Introduction, headline, profile image placeholder, resume modal, and contact CTA
2. **About Me** — Background, interests, career goals, and campus involvement
3. **Education** — B.Tech in Artificial Intelligence & Data Science, Hindustan University, Chennai (2024–2028)
4. **Technical Skills** — Categorized into Programming Languages, Frontend, Backend, Databases, Developer Tools & Hosting, and AI/ML
5. **Projects** — Verified projects with interactive category filters (`All`, `AI & ML`, `Web & Systems`)
6. **Experience** — Existing internship entries preserved accurately without altering dates or completion status
7. **Certifications** — Placeholder structure awaiting verified credentials
8. **Contact** — Email (`mailto:` + copy button), phone, GitHub (`github.com/bakshucodes`), LinkedIn placeholder, and validated contact draft form

## Placeholders to Update Before Internship Applications

- **Profile Photo**: Replace `assets/profile-placeholder.svg` with your headshot (e.g., `assets/profile.jpg`) and update the `<img>` `src` and `alt` in `index.html`.
- **Resume PDF**: Add your PDF file (e.g., `assets/Shaik_Alla_Basha_Resume.pdf`) and update the hero Resume button in `index.html` to link directly to it.
- **LinkedIn URL**: Replace the LinkedIn placeholder block in `index.html` with your verified LinkedIn profile URL.
- **Project Links & Details**: Add GitHub repository URLs for each project card and fill in verified details/stack for **Fault Detection System** (`Project 04`).
- **Certifications**: Populate `#certifications` with verified certificates, issuing organizations, dates, and credential URLs.
- **Education Extras**: Optionally add your verified CGPA and relevant coursework in `#education`.
- **Internship Status**: Confirm whether any `"Present"` dates in `#experience` should be updated with end dates.

## Run Locally

No build tools or package dependencies are required. Start any static HTTP server from the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy with GitHub Pages

1. Push the repository root files (`index.html`, `style.css`, `script.js`, `README.md`, `.nojekyll`, `assets/`) to the `main` branch of `bakshucodes/bakshu-portfolio`.
2. Open **Repository → Settings → Pages** on GitHub.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Once the `pages build and deployment` workflow finishes, visit **[https://bakshucodes.github.io/bakshu-portfolio/](https://bakshucodes.github.io/bakshu-portfolio/)**.
