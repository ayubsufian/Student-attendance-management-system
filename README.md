# Student Attendance Management System

## Project Overview
This is a simple React-based Student Attendance Management System developed for Software Configuration Management (SCM) academic project.

## Features
- User Login (dummy authentication)
- Dashboard with navigation
- Mark Attendance functionality
- Simple JSON-based data storage

## Installation

```bash
npm install
npm run dev
```

Default login credentials:
- Username: `admin`
- Password: `admin123`

## Configuration Items (CI) Register

### Source Code CIs

| CI-ID | File Path | Description | Type | Version |
|-------|-----------|-------------|------|---------|
| CI-001 | `src/components/Login.jsx` | Login component with authentication | Component | 1.0 |
| CI-002 | `src/components/Dashboard.jsx` | Main dashboard component | Component | 1.0 |
| CI-003 | `src/components/Attendance.jsx` | Attendance marking component | Component | 1.0 |
| CI-004 | `src/App.jsx` | Main application component with routing | Component | 1.0 |
| CI-005 | `src/index.jsx` | Application entry point | Component | 1.0 |

### Data CIs

| CI-ID | File Path | Description | Type | Version |
|-------|-----------|-------------|------|---------|
| CI-006 | `src/data/attendance.json` | Attendance records data file | Data | 1.0 |

### Configuration CIs

| CI-ID | File Path | Description | Type | Version |
|-------|-----------|-------------|------|---------|
| CI-007 | `package.json` | Project dependencies and scripts | Config | 1.0 |
| CI-008 | `vite.config.js` | Vite build configuration | Config | 1.0 |
| CI-009 | `index.html` | HTML entry point | Config | 1.0 |
| CI-010 | `.gitignore` | Git ignore rules | Config | 1.0 |

### Documentation CIs

| CI-ID | File Path | Description | Type | Version |
|-------|-----------|-------------|------|---------|
| CI-011 | `README.md` | Project documentation | Doc | 1.0 |
| CI-012 | `docs/SCM_GUIDE.md` | SCM process guide | Doc | 1.0 |
| CI-013 | `docs/CHANGE_REQUESTS.md` | Change request documentation | Doc | 1.0 |

## Project Structure

```
/
├── docs/              # Documentation
├── src/
│   ├── components/    # React components
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   └── Attendance.jsx
│   ├── data/          # Data files
│   │   └── attendance.json
│   ├── App.jsx
│   └── index.jsx
├── tests/             # Test files (future)
├── releases/          # Release artifacts
├── package.json
├── vite.config.js
└── index.html
```

## SCM Information

- **Branching Model**: Feature branches for each component
- **Versioning**: Semantic versioning (v1.0, v1.1, etc.)
- **Baselines**: BL1 (initial structure), BL2 (working prototype)
- **Change Control**: Documented in `docs/CHANGE_REQUESTS.md`

For detailed SCM procedures, see `docs/SCM_GUIDE.md`.

