# Contributing to Sampada Engineering Website

Thank you for contributing to the Sampada Engineering website project! This document outlines our development workflow and contribution guidelines.

## Git Workflow

We follow a **Git Flow** branching strategy:

### Branch Structure

```
main (production)
  ↑
  └── Pull Request (Code Review Required)
  
develop (staging/integration)
  ↑
  ├── feature/    (feature development)
  ├── bugfix/     (bug fixes)
  ├── hotfix/     (urgent production fixes)
  └── chore/      (documentation, dependencies)
```

### Branch Naming Conventions

```
feature/feature-name          # New features
bugfix/bug-description        # Bug fixes
hotfix/critical-issue         # Urgent production fixes
chore/task-description        # Documentation, deps, config
refactor/component-name       # Code refactoring
```

**Examples:**
- `feature/contact-form-validation`
- `bugfix/hero-section-responsive`
- `chore/update-dependencies`
- `hotfix/critical-security-patch`

## Development Workflow

### 1. Create Feature Branch

```bash
# Update develop branch
git checkout develop
git pull origin develop

# Create feature branch from develop
git checkout -b feature/your-feature-name
```

### 2. Make Changes

```bash
# Work on your feature
# Test thoroughly before committing

# Stage changes
git add .

# Commit with descriptive messages
git commit -m "feat: add component-name feature"
```

### Commit Message Format

Follow Conventional Commits:

```
<type>(<scope>): <subject>

<body (optional)>

<footer (optional)>
```

**Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Code style (formatting, missing semicolons, etc.)
- `refactor:` - Code refactoring without feature changes
- `perf:` - Performance improvements
- `test:` - Adding tests
- `chore:` - Build, deps, config changes

**Examples:**
```
feat(hero): add split-screen layout styling
fix(contact-form): correct email validation regex
docs(README): update deployment instructions
chore(deps): update tailwind to v3.4.0
```

### 3. Push to Remote

```bash
# Push feature branch to remote
git push -u origin feature/your-feature-name
```

### 4. Create Pull Request

1. Go to GitHub repository
2. Click "New Pull Request"
3. **Base branch:** `develop`
4. **Compare branch:** `feature/your-feature-name`
5. Fill in PR title and description using the template below

### Pull Request Template

```markdown
## 📋 Description
Brief summary of changes

## 🎯 Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Breaking change
- [ ] Documentation update

## 🔧 Related Issue
Closes #(issue number)

## ✅ Checklist
- [ ] Code follows project style guidelines
- [ ] Self-reviewed own code
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Build passes: `npm run build`
- [ ] Tests updated/added

## 📸 Screenshots (if UI changes)
Attach screenshots or GIFs of changes

## 🚀 Deployment Notes
Any special deployment instructions?
```

### 5. Code Review Process

**Reviewers will:**
- ✓ Review code quality and design patterns
- ✓ Check for security vulnerabilities
- ✓ Verify responsive design implementation
- ✓ Validate TypeScript types and best practices
- ✓ Ensure build passes without errors

**Review Timeline:** 24-48 hours

**Approval Required:** At least 1 code owner approval

### 6. Merge to Main

**After PR approval:**

```bash
# Squash and merge from develop → main
# (Branch protection enforces this on GitHub)

# DO NOT commit directly to main
# All code must go through develop + PR workflow
```

## Development Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Check for errors
npm run lint
```

## Code Quality Standards

### TypeScript
- Strict mode enabled
- All types explicitly defined
- No `any` types without justification

### Styling
- Use Tailwind CSS classes
- Follow design system tokens (colors, typography, spacing)
- No inline styles unless necessary
- Test responsive breakpoints: mobile, md (768px), lg (1024px)

### Components
- Functional components with hooks
- Props typed with TypeScript
- Clear, descriptive names
- Single responsibility principle

### Performance
- Lazy load images where appropriate
- Optimize bundle size
- Use Next.js Image component for images
- Avoid unnecessary re-renders

## Testing Before PR

```bash
# 1. Check build
npm run build

# 2. Check for lint errors
npm run lint

# 3. Test responsiveness
# - Mobile viewport (375px)
# - Tablet viewport (768px)  
# - Desktop viewport (1440px)

# 4. Test on actual browser if possible
npm run dev
# Visit http://localhost:3000
```

## Common Development Tasks

### Adding a New Page

```bash
git checkout -b feature/new-page-name
# Create new page in app/new-page-name/page.tsx
# Test routing and styling
git push -u origin feature/new-page-name
# Create PR
```

### Updating Design System

```bash
git checkout -b chore/design-system-update
# Update tailwind.config.ts
# Test color tokens and typography
git push -u origin chore/design-system-update
# Create PR
```

### Bug Fixes

```bash
git checkout -b bugfix/bug-description
# Fix the bug
# Verify fix
git push -u origin bugfix/bug-description
# Create PR with issue reference: "Closes #123"
```

## Hotfixes (Production Issues)

For critical production bugs:

```bash
# Create hotfix from main
git checkout main
git pull origin main
git checkout -b hotfix/critical-issue

# Fix the issue
git push -u origin hotfix/critical-issue

# Create PR to main for immediate merge
# Also create PR to develop to sync changes
```

## Merge Conflict Resolution

If conflicts arise during PR review:

```bash
# Update your branch with latest develop
git fetch origin
git merge origin/develop

# Resolve conflicts in your editor
# Stage resolved files
git add .
git commit -m "resolve: merge conflicts with develop"
git push origin feature/your-feature-name
```

## Questions or Issues?

- Check existing issues and PRs first
- Ask questions in PR comments
- Follow the code review feedback constructively

---

**Thank you for helping improve Sampada Engineering's website!** 🚀
