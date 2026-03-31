# Andromeda Publishing — React Version

The **final and current version** of the Andromeda Publishing and Academic Services website. A complete rebuild from PHP into a modern React single-page application — featuring a clean component architecture, centralized data layer, custom hooks, and a single reusable component powering all proceeding detail pages.

This is the third iteration of the project, following the [HTML version](https://github.com/EyadHany30/Andromeda-Publisher-HTML) and the [PHP version](https://github.com/EyadHany30/Andromeda-Publisher-PHP).

---

## 🌐 Live Site
[andromedapublisher.org](https://andromedapublisher.org)

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/EyadHany30/Andromeda-Publisher-React.git

# Navigate into the project
cd Andromeda-Publisher-React

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

---

## 📁 Project Structure

```
andromeda-react/
├── public/
│   ├── index.html
│   ├── .htaccess                        # SPA routing + security headers for Apache/cPanel
│   ├── contact_handler.php              # Server-side form handler with smart email routing
│   ├── assets/                          # Images, logos, journals, books, conferences
│   └── files/                           # Downloadable templates and proposals
│
└── src/
    ├── App.jsx                          # Root — routes generated from proceedings data
    ├── index.js
    ├── index.css                        # Tailwind directives + global styles
    │
    ├── components/
    │   ├── Navbar.jsx                   # Responsive navbar with mobile accordions
    │   ├── Footer.jsx
    │   ├── BackToTop.jsx                # Scroll-to-top button with visibility state
    │   ├── PaperItem.jsx                # Reusable paper card with expandable abstract
    │   ├── ProceedingDetail.jsx         # Single component powering all 5 proceeding routes
    │   └── ProceedingSidebar.jsx        # Auto-highlights active proceeding via useLocation
    │
    ├── data/
    │   ├── journals.js                  # Journal data + journalLinks for navbar
    │   ├── books.js
    │   ├── conferences.js               # Full list + featuredConferences for home page
    │   ├── home.js                      # News slides, stats, academic services, nav services
    │   ├── proceedings.js               # Single source of truth — cards + papers combined
    │   └── proceeding_data/
    │       ├── bsm2025.js
    │       ├── bsm2023.js
    │       ├── bsm2021.js
    │       ├── nudm2020.js
    │       └── bsm2017.js
    │
    ├── hooks/
    │   ├── useScrollToTop.js            # Scrolls to top on every route change
    │   ├── useHashScroll.js             # Smooth scrolls to hash anchors after navigation
    │   └── statItem.js                  # Animated counter with IntersectionObserver
    │
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Journals.jsx
        ├── Books.jsx
        ├── Conference.jsx
        ├── Proceeding.jsx               # Lists all proceedings from data/proceedings.js
        ├── Contact.jsx
        ├── ForAuthors.jsx
        ├── Rights.jsx
        ├── Career.jsx
        └── NotFound.jsx                 # 404 fallback page
```

---

## 🏗 Architecture Highlights

**Single component — five routes**

`ProceedingDetail` is one reusable component that powers all 5 proceeding detail pages. Routes are generated dynamically from `proceedings.js` — adding a new conference only requires adding one entry to the data file:

```jsx
// App.jsx — routes generate themselves from data
{proceedings.map(({ to, title, papers }) => (
  <Route
    key={to}
    path={to}
    element={<ProceedingDetail title={title} papers={papers} />}
  />
))}
```

**Centralized data layer**

All content lives in `src/data/` — no hardcoded arrays in JSX files. `proceedings.js` is the single source of truth for both the listing page and the detail routes:

```js
// proceedings.js imports papers and combines everything
import { papers as bsm2025Papers } from './proceeding_data/bsm2025';

export const proceedings = [
  {
    to: '/proceeding/bsm2025',
    title: 'Beyond Standard Model...',
    papers: bsm2025Papers,
    // ...
  },
];
```

**Custom hooks**

- `useScrollToTop` — resets scroll position on every navigation
- `useHashScroll` — handles `/#academic-service` style anchor links across pages with a 100ms delay to let the page render first
- Both are called in `AppContent` which lives inside `<Router>` so `useLocation` works correctly

---

## ✨ Features

- Single page application with client-side routing via React Router v6
- Fully responsive — mobile, tablet, desktop
- Mobile navbar with expandable Journals and Academic Service accordions
- News slider with auto-play, prev/next arrows and dot navigation
- Animated stats counter triggered by IntersectionObserver
- Back to top button with smooth visibility transition
- Lazy loaded images with `fetchpriority="high"` on hero image
- Hash anchor scroll that works across page navigations
- Scroll to top on every route change
- 404 page with fallback route
- Accessible — `aria-label`, `aria-expanded` on all interactive elements
- Meaningful `key` props — no index keys on dynamic lists
- Production `.htaccess` with security headers, gzip, browser caching

---

## 🛠 Tech Stack

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React Router](https://img.shields.io/badge/React_Router_v6-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PHP](https://img.shields.io/badge/PHP_8-777BB4?style=for-the-badge&logo=php&logoColor=white)

**Hosting:** cPanel shared hosting with Apache

---

## 🔄 Project Evolution

| Version | Stack | Repo |
|---------|-------|------|
| v1 — Static | HTML, CSS, JS | [andromeda-html](https://github.com/EyadHany30/Andromeda-Publisher-HTML) |
| v2 — Dynamic | PHP, Apache | [andromeda-php](https://github.com/EyadHany30/Andromeda-Publisher-PHP) |
| v3 — SPA *(this)* | React, Tailwind CSS | [andromeda-react](https://github.com/EyadHany30/Andromeda-Publisher-React) |

---

## 👨‍💻 Author

**Eyad Hany Farouk**
Fullstack Developer at Andromeda Publishing and Academic Services

[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:eyadhany30@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/eyad-hany-a11379229/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/EyadHany30)
