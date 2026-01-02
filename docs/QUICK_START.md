# Quick Start Guide

## Initial Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in terminal).

### 3. Login Credentials

- **Username:** `admin`
- **Password:** `admin123`

## Git Workflow Quick Reference

### First Time Setup

```bash
# Initialize repository
git init

# Add all files
git add .

# Create Baseline 1
git commit -m "BL1: Initial project structure and documentation"
git tag -a BL1 -m "Baseline 1: Initial project structure"
```

### Working with Feature Branches

```bash
# Create feature branch
git checkout -b feature-login

# Make changes, then commit
git add .
git commit -m "feat(login): Description

CI: CI-001
Branch: feature-login"

# Merge to main
git checkout main
git merge feature-login
```

### Working with Change Requests

```bash
# Create CR branch
git checkout -b cr-001-improve-login-error

# Make changes, then commit
git add .
git commit -m "fix(login): Description

CR: CR-001
CI: CI-001"

# Merge to main
git checkout main
git merge cr-001-improve-login-error
```

### Creating Baselines and Releases

```bash
# Baseline 2
git commit -m "BL2: Working prototype"
git tag -a BL2 -m "Baseline 2: Working prototype"

# Release v1.0
git tag -a v1.0 -m "Release v1.0: Initial working system"

# Release v1.1
git tag -a v1.1 -m "Release v1.1: System with change requests"
```

## Project Structure Overview

```
/
├── docs/                    # Documentation
│   ├── SCM_GUIDE.md        # Detailed SCM procedures
│   ├── CHANGE_REQUESTS.md  # Change request documentation
│   └── QUICK_START.md      # This file
├── src/
│   ├── components/         # React components
│   │   ├── Login.jsx       # CI-001
│   │   ├── Dashboard.jsx   # CI-002
│   │   └── Attendance.jsx  # CI-003
│   ├── data/
│   │   └── attendance.json # CI-006
│   ├── App.jsx             # CI-004
│   └── index.jsx           # CI-005
├── tests/                  # Test files (future)
├── releases/               # Release artifacts
└── README.md               # Main documentation
```

## Testing the Application

1. **Login Page**
   - Enter credentials: `admin` / `admin123`
   - Test with wrong credentials to see error message
   - Test successful login redirects to dashboard

2. **Dashboard**
   - Verify welcome message shows username
   - Click "Mark Attendance" button
   - Click "Logout" button

3. **Attendance Page**
   - Enter student name
   - Toggle Present/Absent checkbox
   - Click "Save Attendance"
   - Verify confirmation message appears
   - Verify form resets after 2 seconds

## SCM Deliverables Checklist

- [x] Repository structure created
- [x] React components implemented
- [x] CI Register documented
- [x] Feature branches defined
- [x] Change requests documented
- [x] Baseline procedures documented
- [x] Release procedures documented
- [x] Git commands provided

## Next Steps

1. Initialize Git repository: `git init`
2. Create Baseline 1: Follow commands in SCM_GUIDE.md
3. Test the application: `npm run dev`
4. Implement change requests: Follow CR documentation
5. Create Baseline 2: After CRs are complete
6. Tag releases: v1.0 and v1.1

For detailed information, see:
- `README.md` - Project overview and CI register
- `docs/SCM_GUIDE.md` - Complete SCM procedures
- `docs/CHANGE_REQUESTS.md` - Change request details

