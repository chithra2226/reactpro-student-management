# ReactPro — Student Management System

A full-stack-ready, modern SaaS-style **React CRUD Application** built to demonstrate real-world frontend engineering practices and core React concepts learned during a 15-day React Development internship.

---

## Table of Contents

- [Project Introduction](#project-introduction)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Installation Instructions](#installation-instructions)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [React Concepts Demonstrated](#react-concepts-demonstrated)
- [Screenshots](#screenshots)
- [Future Improvements](#future-improvements)

---

## Project Introduction

**ReactPro – Student Management System** enables academic administrators to manage student records cleanly and efficiently through full **Create, Read, Update, and Delete (CRUD)** operations backed by a REST API simulated with **JSON Server**.

The application follows a layered architecture that separates UI components, state management (Context API + Custom Hooks), form validation, helper utilities, and API services.

---

## Features

### Dashboard
- Live metrics for **Total Students**, **Active Students**, **Inactive Students**, and **Recently Added Students**.
- Department enrollment breakdown with percentage progress bars.
- Recent student records table with one-click profile inspection.

### Create Student
- Student registration form with **auto-generated Student ID** (`STU-YYYY-NNN`).
- Captures Full Name, Email Address, Phone Number, Gender, Department, Year of Study, Date of Birth, Address, Enrollment Date, and Status.
- Client-side validation including **duplicate email prevention**, age checks, phone format validation, and field-level feedback.

### Read Students
- Responsive student directory table with avatar initials and status badges.
- Multi-criteria **real-time search** (by name, email, or Student ID).
- **Department** and **Status** filters that combine seamlessly with search.
- Column **sorting** (Student ID, Name, Department, Enrollment Date, Status).
- Configurable **pagination** with row count preferences persisted in `LocalStorage`.
- Dedicated **Student Details** page (`/students/:id`) with direct URL support.

### Update Student
- Pre-filled edit form (`/students/:id/edit`) fetched directly from the backend.
- Full validation on updated data and instant state synchronization.
- One-click **Active/Inactive status toggle** (`PATCH /students/:id`).
- Real-time toast notifications on success or failure.

### Delete Student
- Safe deletion workflow with an accessible **confirmation dialog** (`Esc` key and backdrop support).
- Automatic dashboard statistics recalculation and graceful API error handling.

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend Library | React 18 (JavaScript ES6+, Functional Components) |
| Build Tool | Vite |
| Routing | React Router DOM v6 |
| State Management | Context API + Custom Hooks |
| HTTP Client | Axios |
| Backend Simulation | JSON Server (`db.json`) |
| Persistence | JSON Server REST API + Browser `LocalStorage` |
| Icons | Lucide React |
| Styling | Modern CSS3 (Custom Properties, Grid, Flexbox) |

---

## Project Architecture

```text
├── db.json                        # JSON Server sample student database
├── index.html                     # HTML entry point
├── package.json                   # Dependencies and npm scripts
├── vite.config.js                 # Vite configuration
└── src/
    ├── assets/
    │   └── logo.svg               # ReactPro SVG brand mark
    ├── components/
    │   ├── ConfirmDialog.jsx      # Accessible delete confirmation modal
    │   ├── Loader.jsx             # Reusable full-page & inline spinners
    │   ├── Navbar.jsx             # Top bar with logo, global search & profile
    │   ├── SearchBar.jsx          # Controlled search input with useRef focus
    │   ├── Sidebar.jsx            # Responsive navigation drawer
    │   ├── StatCard.jsx           # Reusable dashboard metric card
    │   ├── StudentForm.jsx        # Shared controlled form (Add & Edit)
    │   ├── StudentTable.jsx       # Sortable, paginated student table
    │   └── Toast.jsx              # Stacked toast notification container
    ├── context/
    │   └── StudentContext.jsx     # Global CRUD state, stats & toast provider
    ├── hooks/
    │   └── useStudents.js         # Custom hook wrapping StudentContext
    ├── pages/
    │   ├── About.jsx              # Project overview & React concepts showcase
    │   ├── AddStudent.jsx         # Create student page
    │   ├── Dashboard.jsx          # Analytics & recent records dashboard
    │   ├── EditStudent.jsx        # Edit student page
    │   ├── StudentDetails.jsx     # Individual student profile view
    │   └── Students.jsx           # Searchable, filterable student directory
    ├── services/
    │   └── studentService.js      # Axios REST client (GET/POST/PUT/PATCH/DELETE)
    ├── utils/
    │   ├── helpers.js             # ID generator, date formatter, LocalStorage helpers
    │   └── validation.js          # Form & duplicate email validation rules
    ├── App.jsx                    # Application shell & route definitions
    ├── index.css                  # SaaS design system & responsive styles
    └── main.jsx                   # React DOM root mount with BrowserRouter
```

---

## Installation Instructions

1. **Clone or navigate to the project directory**
   ```bash
   cd "c:\INfinova\REACT CRUD"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   *(On Windows PowerShell if script execution policy blocks `npm`, use `npm.cmd install`.)*

---

## Running the Application

You need both the **JSON Server backend** (port `5000`) and the **Vite frontend** (port `5173`) running.

### Option 1: Run Frontend & Backend Together
```bash
npm run dev:all
```

### Option 2: Run in Two Separate Terminals

**Terminal 1 — Start JSON Server Backend (`http://localhost:5000`):**
```bash
npm run server
```

**Terminal 2 — Start Vite Frontend (`http://localhost:5173`):**
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

---

## API Endpoints

JSON Server exposes a full REST API from `db.json` at `http://localhost:5000`:

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/students` | Fetch all students |
| `GET` | `/students/:id` | Fetch a single student by ID |
| `POST` | `/students` | Create a new student record |
| `PUT` | `/students/:id` | Replace/update a student record |
| `PATCH` | `/students/:id` | Partially update a student (e.g., status toggle) |
| `DELETE` | `/students/:id` | Delete a student record |

---

## React Concepts Demonstrated

1. **JSX** — Declarative UI markup across all components and pages.
2. **Components & Props** — Modular components like `StatCard`, `StudentForm`, `StudentTable`, `ConfirmDialog`, and `SearchBar`.
3. **useState** — Local UI state for forms, modals, filters, pagination, and loading flags.
4. **useEffect** — Initial API fetch, single-student route fetching, `LocalStorage` syncing, and modal keyboard listeners.
5. **Context API & useContext** — Global student state, CRUD actions, derived stats, and toast notifications in `StudentContext`.
6. **useRef** — Programmatic input focus in `StudentForm`, `SearchBar`, and `ConfirmDialog`.
7. **useMemo** — Efficient filtering, sorting, dashboard statistics, and auto-ID calculation.
8. **useCallback** — Memoized event handlers and CRUD functions to prevent unnecessary re-renders.
9. **Custom Hooks** — `useStudents` encapsulating context access with safety checks.
10. **React Router DOM** — Multi-page navigation (`/`, `/students`, `/students/add`, `/students/:id`, `/students/:id/edit`, `/about`).
11. **Controlled Components & Validation** — Real-time field validation and duplicate email prevention.
12. **Conditional Rendering, Lists & Keys** — Loading states, empty states, error banners, modals, and keyed table rows.

---

## Screenshots

> Start the app locally and open `http://localhost:5173` to explore:
> - **Dashboard Overview**: KPI cards, department breakdown, and recent enrollments.
> - **Students Directory**: Search, department/status filters, sorting, and pagination.
> - **Registration & Edit Forms**: Auto-generated IDs and real-time validation.
> - **Student Profile View**: Detailed contact and academic information card.

---

## Future Improvements

- Role-based authentication (JWT / OAuth) with protected routes.
- CSV / Excel export and bulk student import.
- Dark mode theme toggle persisted in `LocalStorage`.
- Student attendance and grade tracking modules.
- Automated unit and integration tests using Vitest and React Testing Library.
