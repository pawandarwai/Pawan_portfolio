# Pawan Darwai — Portfolio Website

A fast, static, recruiter-friendly portfolio website hosted on **GitHub Pages** (`https://pawandarwai.github.io/`).

## Structure

```text
pawandarwai.github.io/
├── index.html                  # Semantic HTML5, SEO, Open Graph & layout
├── css/
│   └── styles.css              # Dark/Light theme variables, Grid/Flexbox, responsive styles
├── js/
│   ├── projects-data.js        # Centralized projects & case-study data
│   └── main.js                 # Theme toggle, filtering, case-study modal, copy email, Formspree
├── assets/
│   ├── Pawan_Darwai_Resume.pdf # Add your resume PDF here
│   └── images/                 # Add real project screenshots here
├── favicon.svg
└── README.md
```

## Quick Setup Checklist

1. **Add your Resume PDF**
   - Save your resume at `assets/Pawan_Darwai_Resume.pdf` (exact name so all download buttons work).

2. **Connect the Contact Form (Formspree)**
   - Create a free account at [formspree.io](https://formspree.io) and create a new form.
   - Copy your form endpoint ID (from `https://formspree.io/f/XXXXXXXX`).
   - Replace `YOUR_FORM_ID` inside `index.html` on the `#contact-form` `action` attribute.

3. **Add Real Project Screenshots (optional)**
   - Drop PNG/WebP screenshots into `assets/images/`.
   - Open `js/projects-data.js` and set the `image` field on that project, e.g.:
     ```js
     image: 'assets/images/aiml-project-hub.png',
     ```
   - Until an image path is added, the card displays a clean UI preview mockup.

4. **Update Projects / Links**
   - Edit `js/projects-data.js` to add new projects, update `liveUrl`/`repoUrl`, or edit case-study details.

5. **Deploy on GitHub Pages**
   - Push to the `pawandarwai.github.io` public repository (`main` branch).
   - Go to **Settings → Pages → Branch: `main`, Folder: `/ (root)` → Save**.
