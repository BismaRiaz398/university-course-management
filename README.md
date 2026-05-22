# University Course Management System (UCMS)

React app with **Bootstrap**, **HTML**, and **CSS 3D effects** (no extra UI libraries).

## Tech Used

- React + React Router
- HTML + CSS (3D transforms, perspective, depth shadows)
- Bootstrap 5 (CDN)

## Folder Structure (required only)

```
src/
├── Context/AppContext.jsx
├── components/
│   ├── Navbar.jsx
│   ├── StudentCard.jsx
│   ├── CourseCard.jsx
│   └── EnrollmentTable.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── StudentsPage.jsx
│   ├── CoursesPage.jsx
│   ├── EnrollPage.jsx
│   ├── EnrollmentsPage.jsx
│   └── StudentDetailPage.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 3D Effects (CSS only)

- Cards lift and tilt on hover (`perspective`, `rotateX`, `translateZ`)
- Dashboard stat blocks with depth and shine
- 3D layered buttons
- Glass navbar with depth shadow
- Perspective grid background
