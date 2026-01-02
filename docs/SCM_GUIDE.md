# SCM Process Guide

## Git Commands for SCM Workflow

### Initial Setup

```bash
# Initialize Git repository
git init

# Add all files
git add .

# First commit - Baseline 1 (BL1)
git commit -m "BL1: Initial project structure and documentation

- Created repository structure (docs, src, tests, releases)
- Added React components (Login, Dashboard, Attendance)
- Added configuration files (package.json, vite.config.js)
- Added attendance.json data file
- Added README.md and SCM documentation

Baseline: BL1
CIs: CI-001 through CI-013"

# Tag Baseline 1
git tag -a BL1 -m "Baseline 1: Initial project structure"
```

### Feature Branch Workflow

#### Feature: Login Component

```bash
# Create and switch to feature branch
git checkout -b feature-login

# Make changes to Login.jsx
# ... edit files ...

# Commit changes
git add src/components/Login.jsx
git commit -m "feat(login): Implement login component

- Add username and password fields
- Add dummy validation logic
- Add error handling
- Connect to dashboard on success

CI: CI-001
Branch: feature-login"

# Merge back to main
git checkout main
git merge feature-login -m "Merge feature-login: Login component implementation"
```

#### Feature: Dashboard Component

```bash
# Create and switch to feature branch
git checkout -b feature-dashboard

# Make changes to Dashboard.jsx
# ... edit files ...

# Commit changes
git add src/components/Dashboard.jsx
git commit -m "feat(dashboard): Implement dashboard component

- Add welcome message
- Add Mark Attendance button
- Add Logout button
- Connect navigation to attendance page

CI: CI-002
Branch: feature-dashboard"

# Merge back to main
git checkout main
git merge feature-dashboard -m "Merge feature-dashboard: Dashboard component implementation"
```

#### Feature: Attendance Component

```bash
# Create and switch to feature branch
git checkout -b feature-attendance

# Make changes to Attendance.jsx
# ... edit files ...

# Commit changes
git add src/components/Attendance.jsx
git commit -m "feat(attendance): Implement attendance marking component

- Add student name input field
- Add Present/Absent checkbox
- Add save functionality (console log)
- Add form validation
- Add success message

CI: CI-003
Branch: feature-attendance"

# Merge back to main
git checkout main
git merge feature-attendance -m "Merge feature-attendance: Attendance component implementation"
```

### Change Request Workflow

#### Change Request 1: Improve Login Error Message

```bash
# Create branch for change request
git checkout -b cr-001-improve-login-error

# Make changes to Login.jsx
# ... edit error message ...

# Commit changes
git add src/components/Login.jsx
git commit -m "fix(login): Improve login error message display

- Enhance error message styling
- Add better user feedback
- Improve error visibility

CR: CR-001
CI: CI-001
Branch: cr-001-improve-login-error"

# Merge back to main
git checkout main
git merge cr-001-improve-login-error -m "Merge CR-001: Improve login error message"
```

#### Change Request 2: Add Logout Button

```bash
# Create branch for change request
git checkout -b cr-002-add-logout-button

# Make changes to Dashboard.jsx
# ... add logout button if not present ...

# Commit changes
git add src/components/Dashboard.jsx
git commit -m "feat(dashboard): Add logout button functionality

- Add logout button to dashboard
- Implement logout handler
- Return to login page on logout

CR: CR-002
CI: CI-002
Branch: cr-002-add-logout-button"

# Merge back to main
git checkout main
git merge cr-002-add-logout-button -m "Merge CR-002: Add logout button"
```

#### Change Request 3: Improve Attendance Confirmation

```bash
# Create branch for change request
git checkout -b cr-003-improve-attendance-confirmation

# Make changes to Attendance.jsx
# ... improve confirmation message ...

# Commit changes
git add src/components/Attendance.jsx
git commit -m "feat(attendance): Improve attendance confirmation message

- Add visual confirmation feedback
- Enhance success message styling
- Add auto-reset after confirmation

CR: CR-003
CI: CI-003
Branch: cr-003-improve-attendance-confirmation"

# Merge back to main
git checkout main
git merge cr-003-improve-attendance-confirmation -m "Merge CR-003: Improve attendance confirmation"
```

### Baseline 2 (BL2) - Working Prototype

```bash
# After all features and CRs are merged
git add .
git commit -m "BL2: Working prototype with all features and change requests

- All components implemented and functional
- Change requests CR-001, CR-002, CR-003 completed
- System ready for release v1.0

Baseline: BL2
CIs: All updated to version 1.0"

# Tag Baseline 2
git tag -a BL2 -m "Baseline 2: Working prototype"
```

### Release Management

#### Release v1.0 (Initial Working System)

```bash
# Ensure all changes are committed
git checkout main

# Create release branch
git checkout -b release/v1.0

# Final checks and updates
# ... make any final adjustments ...

# Commit release preparation
git commit -m "chore(release): Prepare release v1.0

- Initial working system
- All core features implemented
- Documentation complete

Release: v1.0
Baseline: BL1"

# Tag release
git tag -a v1.0 -m "Release v1.0: Initial working system"

# Merge back to main
git checkout main
git merge release/v1.0 -m "Merge release/v1.0"
```

#### Release v1.1 (After Change Requests)

```bash
# After CRs are completed
git checkout main

# Create release branch
git checkout -b release/v1.1

# Commit release preparation
git commit -m "chore(release): Prepare release v1.1

- All change requests implemented (CR-001, CR-002, CR-003)
- Improved user experience
- Enhanced error handling

Release: v1.1
Baseline: BL2
Change Requests: CR-001, CR-002, CR-003"

# Tag release
git tag -a v1.1 -m "Release v1.1: System with change requests"

# Merge back to main
git checkout main
git merge release/v1.1 -m "Merge release/v1.1"
```

### Viewing History and Tags

```bash
# View commit history
git log --oneline --graph --all

# View all tags
git tag -l

# View specific tag
git show BL1
git show v1.0

# View differences between baselines
git diff BL1 BL2

# View differences between releases
git diff v1.0 v1.1
```

### Branch Management

```bash
# List all branches
git branch -a

# Delete feature branch after merge
git branch -d feature-login

# Delete remote branch (if applicable)
git push origin --delete feature-login
```

## Commit Message Format

Follow this format for SCM compliance:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `chore`: Maintenance tasks
- `docs`: Documentation changes

**Footer should include:**
- CR: Change Request ID (if applicable)
- CI: Configuration Item ID
- Branch: Branch name
- Baseline: Baseline ID (if applicable)

## Best Practices

1. **Always create feature branches** for new functionality
2. **Reference CI IDs** in commit messages
3. **Tag baselines** after major milestones
4. **Document change requests** before implementation
5. **Keep commits atomic** (one logical change per commit)
6. **Write descriptive commit messages** following the format above

