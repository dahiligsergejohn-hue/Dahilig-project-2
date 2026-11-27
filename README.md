# Kabankalan Catholic College Inc. Landing Page

A responsive institutional landing page for **Kabankalan Catholic College Inc.**, built with HTML5, CSS3, Bootstrap 5, Bootstrap Icons, and vanilla JavaScript.

## Features

- Responsive navigation with a mobile collapse menu
- Full-width photographic hero section
- About, academics, admissions, campus life, news, and contact sections
- Rounded responsive image gallery
- Embedded Google Maps search preview with an external Maps link
- Smooth scrolling, active navigation highlighting, reveal animations, and back-to-top control
- Accessibility features including skip navigation, semantic landmarks, focus states, and reduced-motion support
- Sample program listings, admissions details, and news announcements are clearly marked as pending verification or demonstration content

## Project Structure

```text
.
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── kcc-alpha.png
│   │   ├── hero-campus.jpg
│   │   ├── kcc-library.jpg
│   │   ├── student-collaboration.jpg
│   │   ├── library-study.jpg
│   │   ├── lecture-hall.jpg
│   │   ├── group-project.jpg
│   │   ├── science-lab.jpg
│   │   └── campus-walk.jpg
│   └── js/
│       └── main.js
└── README.md
```

## Local Setup

No installation or build step is required. Serve the project with any static web server:

```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```

Then open `http://localhost:8000`.

For XAMPP, copy the project folder to `C:\xampp\htdocs\` and open it through the local Apache server.

## GitHub Pages Deployment

1. Create a GitHub repository named `dahilig-project-2`.
2. Push the `main` branch to GitHub.
3. Open the repository **Settings**.
4. In **Pages**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/ (root)` folder as the source.
6. Save and wait for GitHub Pages to publish the site.

Because the project uses relative asset paths and contains no build output, it can be deployed directly from the repository root.

## Content Verification

Academic programs, application requirements, deadlines, schedules, and news cards are sample or demonstration content. Official information should be confirmed directly with Kabankalan Catholic College Inc. before publishing verified institutional claims.

The hero and gallery photographs are representative educational photographs and are not identified as actual KCC facilities. Photograph credits are included in the website footer.
