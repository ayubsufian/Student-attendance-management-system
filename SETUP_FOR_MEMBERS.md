# Quick Setup Instructions for Repository Owner

## Step 1: Push the New Documentation Files

Before members start, make sure the new collaboration guides are on GitHub:

```bash
git add docs/COLLABORATION_GUIDE.md docs/MEMBER_ASSIGNMENTS.md docs/CHANGE_REQUESTS.md
git commit -m "docs: Add collaboration guide and member assignments for 5-member team"
git push origin master:main
```

## Step 2: Delete Existing CR Branches (Optional - for fresh start)

If you want members to create fresh branches, delete existing CR branches:

```bash
# Delete local branches
git branch -D cr-001-improve-login-error
git branch -D cr-002-add-logout-button  
git branch -D cr-003-improve-attendance-confirmation

# Delete remote branches (if they exist)
git push origin --delete cr-001-improve-login-error
git push origin --delete cr-002-add-logout-button
git push origin --delete cr-003-improve-attendance-confirmation
```

**Note**: This is optional. Members can create new branches with different names if you prefer.

## Step 3: Add Collaborators on GitHub

1. Go to: https://github.com/ars-ema/Student-attendance-management-system/settings/access
2. Click "Add people" or "Invite a collaborator"
3. Search for each team member's GitHub username
4. Add them with "Write" access
5. Each member will receive an email invitation

## Step 4: Share with Team Members

Share these documents with your team:
- `docs/COLLABORATION_GUIDE.md` - Complete workflow instructions
- `docs/MEMBER_ASSIGNMENTS.md` - Who does what (fill in names)

## Step 5: Members Follow the Guide

Each member should:
1. Read `docs/COLLABORATION_GUIDE.md`
2. Clone the repository
3. Configure git with their unique email
4. Work on their assigned CR in order (Member 1 → 2 → 3 → 4 → 5)
5. Push their branch to GitHub

## Verifying Contributors

After all members push, check:
- **Branches**: https://github.com/ars-ema/Student-attendance-management-system/branches
- **Contributors**: https://github.com/ars-ema/Student-attendance-management-system/graphs/contributors
- **Commits**: Each branch should show commits with different author names

## Important Notes

✅ Each member MUST use a different email in git config  
✅ Members push sequentially to avoid conflicts  
✅ Branches stay separate (no merging required)  
✅ All commits will be visible with proper author attribution  

