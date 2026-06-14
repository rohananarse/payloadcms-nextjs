# GitHub Repository Setup Guide

## Step 1: Create Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. **Repository name:** `sampada-engineering`
3. **Description:** Sampada Engineering - Precision Manufacturing Website
4. **Visibility:** Select "Private" (recommended for company projects) or "Public"
5. **Do NOT initialize** with README, .gitignore, or license
6. Click "Create repository"

## Step 2: Add Remote and Push Code

```bash
cd /Users/rohan/Downloads/sampada-engineering

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/sampada-engineering.git

# Verify remote
git remote -v
# Output should show:
# origin  https://github.com/YOUR_USERNAME/sampada-engineering.git (fetch)
# origin  https://github.com/YOUR_USERNAME/sampada-engineering.git (push)

# Push main branch
git checkout main
git push -u origin main

# Push develop branch
git checkout develop
git push -u origin develop

# Set main as default branch (optional)
git push -u origin --all
```

## Step 3: Configure Branch Protection Rules

### Protect Main Branch

1. Go to GitHub repo → **Settings** → **Branches**
2. Click "Add rule" under "Branch protection rules"
3. **Pattern name:** `main`
4. Enable:
   - ✅ Require a pull request before merging
   - ✅ Require approvals (set to **1**)
   - ✅ Require review from code owners
   - ✅ Require branches to be up to date before merging
   - ✅ Require status checks to pass before merging (add `build` if CI/CD set up)
   - ✅ Include administrators
5. Click "Create"

### Protect Develop Branch (Recommended)

1. Click "Add rule" again
2. **Pattern name:** `develop`
3. Enable:
   - ✅ Require a pull request before merging
   - ✅ Require approvals (set to **1**)
   - ✅ Require review from code owners
   - ✅ Require branches to be up to date before merging
4. Click "Create"

## Step 4: Add Code Reviewers (CODEOWNERS)

The `CODEOWNERS` file is already configured. Reviewers are:
- **@sampadaeng** (or your GitHub username)

### To change reviewers:

1. Edit `/CODEOWNERS` file
2. Replace `@sampadaeng` with your GitHub username
3. For team-based reviews, use: `@org/team-name`

**Example with team:**
```
* @company/backend-team
components/ @company/frontend-team
```

## Step 5: Set Up Automated PR Template

The PR template is configured at `.github/pull_request_template.md`

GitHub will **automatically populate** this template when someone creates a PR. Users will:
1. Click "New Pull Request"
2. Template appears automatically
3. Fill in the sections
4. Submit PR

## Step 6: Configure GitHub Actions (Optional - For CI/CD)

### Add Build Check (Verify Build Passes)

Create `.github/workflows/build.yml`:

```yaml
name: Build

on:
  pull_request:
    branches: [develop, main]
  push:
    branches: [develop, main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [18.x, 20.x]
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Use Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run build
        run: npm run build
      
      - name: Check for lint errors
        run: npm run lint
```

This ensures every PR must pass the build before merging!

## Step 7: Workflow Summary

```
1. Developer creates feature branch from develop
   ↓
2. Push feature to GitHub
   ↓
3. Create Pull Request to develop
   ↓
4. Automated checks run (build, lint)
   ↓
5. Code owner reviews PR
   ↓
6. If approved → Merge to develop
   ↓
7. When ready for production → Create PR: develop → main
   ↓
8. Code owner approves
   ↓
9. Deploy from main to production
```

## Quick Reference Commands

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/sampada-engineering.git

# Update local develop from remote
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/my-feature

# Push changes
git push -u origin feature/my-feature

# After PR approval and merge
git checkout develop
git pull origin develop
```

## Access Control

### Add Collaborators

1. Go to repo **Settings** → **Collaborators**
2. Click "Add people"
3. Enter GitHub username
4. Set role:
   - **Maintain** - For code reviewers
   - **Write** - For regular contributors
   - **Admin** - For project owners

## Protection Summary

| Branch | Requires PR | Requires Review | Status Checks | Delete Protected |
|--------|-------------|-----------------|---------------|-----------------|
| main   | ✅          | ✅ (1 needed)   | ✅            | ✅              |
| develop| ✅          | ✅ (1 needed)   | ✅            | ✅              |
| feature| ❌          | ❌              | ❌            | ❌              |

## Troubleshooting

### "origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/sampada-engineering.git
```

### "fatal: refusing to merge unrelated histories"
```bash
git pull origin main --allow-unrelated-histories
```

### "Protected branch requires PR"
This is expected! Always create a PR if branch protection is enabled.

---

**Your GitHub repository is now properly configured for team collaboration!** 🎉
