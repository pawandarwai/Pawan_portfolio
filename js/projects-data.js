/**
 * Centralized project & hackathon data for Pawan Darwai's portfolio.
 */
window.PROJECTS_DATA = [
  {
    "id": "bhoomitech",
    "title": "BhoomiTech — Crop Disease AI",
    "categories": [
      "aiml",
      "hackathon"
    ],
    "featured": false,
    "status": "Hackathon",
    "statusType": "hackathon",
    "date": "Jan – Feb 2026",
    "role": "ML & Frontend · Technocrats 2K26",
    "summary": "Smart agriculture prototype that detects crop diseases from leaf images using a CNN model and gives practical crop-management recommendations.",
    "impact": [
      "Trained a Convolutional Neural Network (CNN) pipeline for leaf-image classification.",
      "Paired predictions with a clean, farmer-friendly interface pitched live to judges."
    ],
    "tech": [
      "Python",
      "CNN",
      "Scikit-learn",
      "JavaScript"
    ],
    "liveUrl": "https://tic-py-rates-of-the-caribbean.vercel.app",
    "repoUrl": "https://github.com/pawandarwai/tic-Py-rates-of-the-Caribbean",
    "image": "",
    "mockType": "bhoomi",
    "caseStudy": {
      "problem": "Farmers often identify crop diseases too late, leading to avoidable yield loss. They need a quick, approachable tool that translates leaf photos into clear next steps.",
      "solution": "Built BhoomiTech for Technocrats Innovation Challenge 2K26 — combining a CNN image classifier with a simple web interface that surfaces disease labels and actionable care tips.",
      "highlights": [
        "Image preprocessing and CNN classification pipeline built in Python.",
        "Actionable recommendation cards instead of raw probability outputs.",
        "Delivered and pitched as a live working demo under hackathon deadlines."
      ],
      "outcome": "Successfully presented to judges at Technocrats Innovation Challenge 2K26."
    }
  },
  {
    "id": "sistec-event-hub",
    "title": "SISTec Event Hub",
    "categories": [
      "fullstack"
    ],
    "featured": true,
    "status": "Live",
    "statusType": "live",
    "date": "2026",
    "role": "Solo Builder · Full-Stack & Serverless",
    "summary": "A zero-cost campus event discovery and registration portal built on GitHub Pages, Google Apps Script, and Google Sheets — with solo & team registrations, digital passes, certificates, and a full admin dashboard.",
    "impact": [
      "Dynamic event & hackathon landing pages with rules, timeline, prizes, FAQs, rulebook PDF, and post-registration WhatsApp invites.",
      "Passphrase-protected admin portal with browser-side WebP poster compression, Google Drive uploads, registrations viewer, and CSV export.",
      "Server-side concurrency protection via LockService, duplicate enrollment/email blocking, seat limits, deadline enforcement, and formula-injection sanitization."
    ],
    "tech": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Google Apps Script",
      "Google Sheets",
      "GitHub Pages"
    ],
    "liveUrl": "https://pawandarwai.github.io/sistec_event_hub/",
    "repoUrl": "https://github.com/pawandarwai/sistec_event_hub",
    "image": "",
    "mockType": "events",
    "caseStudy": {
      "problem": "Campus event registrations run through basic forms often break down with duplicate entries, overbooked seats during peak traffic, cropped posters, and messy manual tracking across multiple sheets.",
      "solution": "Built a complete, zero-cost multi-page portal (listing, event landing page, admin dashboard, pass, and certificate pages) powered by Google Apps Script and Google Sheets — with instant localStorage caching and background data refresh.",
      "highlights": [
        "Solo & dynamic team registration flows (normal events stay short; hackathons unlock team name and member fields automatically).",
        "Server-side LockService prevents race conditions, enforcing seat capacity, deadlines, duplicate blocking, and honeypot spam protection.",
        "Passphrase-protected admin dashboard handles event CRUD, WebP poster compression + Drive uploads, announcements, and CSV exports without exposing student data publicly.",
        "Zero-crop poster framing using ambient blurred backgrounds so portrait, square, and landscape posters all look sharp."
      ],
      "outcome": "Completed end-to-end with public portal, event pages, admin dashboard, pass & certificate views, and zero hosting cost."
    }
  },
  {
    "id": "aiml-project-hub",
    "title": "AIML Project Hub",
    "categories": [
      "fullstack"
    ],
    "featured": false,
    "status": "Live",
    "statusType": "live",
    "date": "2026",
    "role": "Solo Builder · Architecture & UI",
    "summary": "A centralized project-tracking portal built for 21 B.Tech AI/ML teams at SISTec Bhopal, featuring live status tracking, team rosters, and a 3-phase presentation schedule.",
    "impact": [
      "Replaced scattered spreadsheet links with a fast, searchable mobile-first portal for 21 student teams.",
      "Built a zero-cost serverless pipeline (Google Forms → Sheets → Apps Script JSON API → GitHub Pages).",
      "Created an admin panel that commits directly via GitHub REST API, syncs Sheets in one click, and exports JSON, CSV, and PDF."
    ],
    "tech": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Google Apps Script",
      "GitHub REST API",
      "GitHub Pages"
    ],
    "liveUrl": "https://pawandarwai.github.io/AIML_Project_Hub/",
    "repoUrl": "https://github.com/pawandarwai/AIML_Project_Hub",
    "image": "",
    "mockType": "hub",
    "caseStudy": {
      "problem": "Tracking 21 class project teams across multiple evaluation phases became messy with static spreadsheets and WhatsApp messages. Students and faculty needed one reliable place to check progress, members, and schedules.",
      "solution": "Designed a lightweight static frontend hosted on GitHub Pages backed by Google Sheets and an Apps Script JSON endpoint so data stays live without managing a paid server.",
      "highlights": [
        "Instant client-side search, phase filters, and responsive cards designed for phone screens.",
        "One-click admin sync that updates repository data through the GitHub REST API without manual git pushes.",
        "Built-in export workflows (JSON, CSV, and formatted PDF reports) for faculty review."
      ],
      "outcome": "Actively used to organize 21 student teams with zero hosting cost and instant content updates."
    }
  },
  {
    "id": "college-erp",
    "title": "College ERP System",
    "categories": [
      "fullstack"
    ],
    "featured": false,
    "status": "Completed",
    "statusType": "shipped",
    "date": "Nov 2025",
    "role": "Backend & Full-Stack",
    "summary": "A Flask and MongoDB web application to manage student records, attendance tracking, and fee status with role-based access control.",
    "impact": [
      "Implemented distinct dashboards and permissions for Admin, Faculty, and Student roles.",
      "Modeled student, attendance, and fee documents cleanly in MongoDB."
    ],
    "tech": [
      "Flask",
      "MongoDB",
      "Python",
      "HTML5",
      "CSS3"
    ],
    "liveUrl": "",
    "repoUrl": "",
    "image": "",
    "mockType": "erp",
    "caseStudy": {
      "problem": "Managing student profiles, daily attendance, and fee tracking requires clear separation between what admins, faculty, and students can view or modify.",
      "solution": "Engineered a Flask backend connected to MongoDB with role-based access control (RBAC) routes and clean server-rendered templates.",
      "highlights": [
        "Three-tier RBAC protecting admin, faculty, and student actions.",
        "Centralized CRUD flows for student records, attendance updates, and fee status.",
        "Structured MongoDB collections designed for quick lookups and future reporting."
      ],
      "outcome": "Delivered a working multi-role ERP prototype in November 2025."
    }
  },
  {
    "id": "alumni-connect",
    "title": "Alumni Connect",
    "categories": [
      "fullstack",
      "hackathon"
    ],
    "featured": false,
    "status": "Hackathon",
    "statusType": "hackathon",
    "date": "2025",
    "role": "Backend & Schema · SIH 2025",
    "summary": "Student-alumni mentorship and networking platform featuring a Python backend, MongoDB schema, and mentor-matching logic.",
    "impact": [
      "Designed the MongoDB schema for alumni profiles, interests, and mentorship requests.",
      "Built matching logic connecting students with relevant alumni mentors."
    ],
    "tech": [
      "Python",
      "MongoDB",
      "REST API"
    ],
    "liveUrl": "",
    "repoUrl": "",
    "image": "",
    "mockType": "alumni",
    "caseStudy": {
      "problem": "Students rarely have a structured way to discover relevant alumni mentors for career guidance, referrals, or project feedback.",
      "solution": "Created Alumni Connect for Smart India Hackathon 2025 with a Python backend and MongoDB data model built around interest- and domain-based mentor matching.",
      "highlights": [
        "Normalized-meets-document schema tailored for alumni discovery and mentorship state.",
        "Matching logic ranking mentor suggestions based on overlapping skills and domains.",
        "Collaborated with teammates to deliver a working prototype within the hackathon sprint."
      ],
      "outcome": "Delivered working backend and prototype for Smart India Hackathon 2025."
    }
  }
];
