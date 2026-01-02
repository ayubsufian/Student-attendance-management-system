# Collaboration Guide for Group Members

This guide explains how each group member should contribute their change request sequentially.

## Overview

- **Total Members**: 5
- **Change Requests**: CR-001, CR-002, CR-003 (plus 2 additional if needed)
- **Goal**: Each member pushes their assigned CR branch with commits visible on GitHub

## Step 1: Repository Owner - Add Collaborators on GitHub

1. Go to: https://github.com/ars-ema/Student-attendance-management-system
2. Click **Settings** (top right of repository page)
3. Click **Collaborators** in the left sidebar
4. Click **Add people** button
5. Search for each team member's GitHub username and add them
6. Each member will receive an email invitation to collaborate

**Alternative**: If members don't have GitHub accounts, they can still commit using their own git config (name/email), and you can push for them.

## Step 2: Each Member - Initial Setup

Each member should do this ONCE on their computer:

```bash
# Clone the repository
git clone https://github.com/ars-ema/Student-attendance-management-system.git
cd Student-attendance-management-system

# Configure git with YOUR name and email (IMPORTANT: Each member uses different email)
git config user.name "Member 1 Name"  # Replace with actual name
git config user.email "member1@example.com"  # Replace with actual email

# Verify your config
git config user.name
git config user.email
```

**Important**: Each member must use a DIFFERENT email address so GitHub shows them as separate contributors!

## Step 3: Assign Change Requests to Members

### Recommended Assignment:

| Member | CR Assignment | Branch Name | File to Modify |
|--------|---------------|-------------|----------------|
| Member 1 | CR-001 | `cr-001-improve-login-error` | `src/components/Login.jsx` |
| Member 2 | CR-002 | `cr-002-add-logout-button` | `src/components/Dashboard.jsx` |
| Member 3 | CR-003 | `cr-003-improve-attendance-confirmation` | `src/components/Attendance.jsx` |
| Member 4 | CR-004 (New) | `cr-004-enhance-ui-styling` | Multiple files |
| Member 5 | CR-005 (New) | `cr-005-add-validation` | Multiple files |

## Step 4: Member Workflow - Sequential Push

### For Member 1 (First to push):

```bash
# Make sure you're on main and up to date
git checkout main
git pull origin main

# Create and checkout your CR branch from main
git checkout -b cr-001-improve-login-error

# Make your changes to Login.jsx (follow CR-001 requirements)
# ... edit src/components/Login.jsx ...

# Stage and commit your changes
git add src/components/Login.jsx
git commit -m "fix(login): Improve login error message display

- Enhance error message styling
- Add better user feedback
- Improve error visibility

CR: CR-001
CI: CI-001
Author: [Your Name]"

# Push your branch to GitHub
git push origin cr-001-improve-login-error

# Verify on GitHub: You should see your branch and commit
```

### For Member 2 (After Member 1 has pushed):

```bash
# Make sure you're on main and up to date
git checkout main
git pull origin main

# Create and checkout your CR branch from main
git checkout -b cr-002-add-logout-button

# Make your changes to Dashboard.jsx (follow CR-002 requirements)
# ... edit src/components/Dashboard.jsx ...

# Stage and commit your changes
git add src/components/Dashboard.jsx
git commit -m "feat(dashboard): Add logout button functionality

- Add logout button to dashboard
- Implement logout handler
- Return to login page on logout

CR: CR-002
CI: CI-002
Author: [Your Name]"

# Push your branch to GitHub
git push origin cr-002-add-logout-button
```

### For Member 3 (After Member 2 has pushed):

```bash
# Make sure you're on main and up to date
git checkout main
git pull origin main

# Create and checkout your CR branch from main
git checkout -b cr-003-improve-attendance-confirmation

# Make your changes to Attendance.jsx (follow CR-003 requirements)
# ... edit src/components/Attendance.jsx ...

# Stage and commit your changes
git add src/components/Attendance.jsx
git commit -m "feat(attendance): Improve attendance confirmation message

- Add visual confirmation feedback
- Enhance success message styling
- Add auto-reset after confirmation

CR: CR-003
CI: CI-003
Author: [Your Name]"

# Push your branch to GitHub
git push origin cr-003-improve-attendance-confirmation
```

### For Member 4 (After Member 3 has pushed):

```bash
git checkout main
git pull origin main
git checkout -b cr-004-enhance-ui-styling

# Make your changes (e.g., improve styling across components)
# ... make changes ...

git add .
git commit -m "feat(ui): Enhance UI styling across components

- Improve overall design consistency
- Add better color scheme
- Enhance component spacing

CR: CR-004
Author: [Your Name]"

git push origin cr-004-enhance-ui-styling
```

### For Member 5 (After Member 4 has pushed):

```bash
git checkout main
git pull origin main
git checkout -b cr-005-add-validation

# Make your changes (e.g., add form validation)
# ... make changes ...

git add .
git commit -m "feat(validation): Add input validation

- Add form validation
- Improve error handling
- Enhance user feedback

CR: CR-005
Author: [Your Name]"

git push origin cr-005-add-validation
```

## Step 5: Verify Contributors on GitHub

After all members have pushed:

1. Go to: https://github.com/ars-ema/Student-attendance-management-system
2. Click **Insights** tab
3. Click **Contributors** in the left sidebar
4. You should see all 5 members listed with their commit counts

**To see all branches:**
- Click the branch dropdown (shows "main")
- You should see all 5 CR branches: `cr-001-*`, `cr-002-*`, `cr-003-*`, `cr-004-*`, `cr-005-*`

## Important Notes

1. **Sequential Push**: Members should push in order (1 → 2 → 3 → 4 → 5) to avoid conflicts
2. **Different Emails**: Each member MUST use a different email in git config to appear as separate contributors
3. **Branch from main**: Always create your branch from the latest `main` branch
4. **Don't merge yet**: Branches stay separate for now (as requested)
5. **Commit Messages**: Always include CR number and your name

## Troubleshooting

### If you get authentication errors:
```bash
# Use personal access token instead of password
# Or use SSH keys
```

### If your changes are already on the branch:
```bash
# Reset the branch to start fresh (if needed)
git checkout cr-XXX-your-branch
git reset --hard origin/main
# Then make your changes and commit
```

### To see all contributors:
```bash
git shortlog -sn  # Shows commit counts by author
```

## Summary

✅ Each member clones the repo  
✅ Each member configures git with unique name/email  
✅ Each member creates their CR branch from main  
✅ Each member makes changes and commits  
✅ Each member pushes their branch sequentially  
✅ All branches and contributors visible on GitHub  

---

**Next Steps**: After all members have pushed, you can merge branches to main if needed, or keep them separate for demonstration purposes.

