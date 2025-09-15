# Git Setup and Push Guide

Follow these steps to push your MedDetect Pro project to Git:

## Step 1: Download Project Files

Since you're working in a WebContainer environment, you'll need to download the project files to your local machine first.

## Step 2: Initialize Git Repository

Open your terminal/command prompt in the project directory and run:

```bash
# Initialize a new Git repository
git init

# Add all files to staging
git add .

# Create your first commit
git commit -m "Initial commit: MedDetect Pro tumor detection application"
```

## Step 3: Create Remote Repository

### Option A: GitHub
1. Go to [GitHub.com](https://github.com)
2. Click "New repository"
3. Name it `meddetect-pro` or `tumor-detection-app`
4. Don't initialize with README (we already have one)
5. Click "Create repository"

### Option B: GitLab
1. Go to [GitLab.com](https://gitlab.com)
2. Click "New project"
3. Choose "Create blank project"
4. Name it `meddetect-pro`
5. Set visibility level as needed
6. Click "Create project"

### Option C: Bitbucket
1. Go to [Bitbucket.org](https://bitbucket.org)
2. Click "Create repository"
3. Name it `meddetect-pro`
4. Choose Git as version control
5. Click "Create repository"

## Step 4: Connect Local Repository to Remote

Replace `<your-username>` and `<repository-name>` with your actual values:

### For GitHub:
```bash
git remote add origin https://github.com/<your-username>/<repository-name>.git
git branch -M main
git push -u origin main
```

### For GitLab:
```bash
git remote add origin https://gitlab.com/<your-username>/<repository-name>.git
git branch -M main
git push -u origin main
```

### For Bitbucket:
```bash
git remote add origin https://bitbucket.org/<your-username>/<repository-name>.git
git branch -M main
git push -u origin main
```

## Step 5: Verify Upload

1. Refresh your repository page
2. You should see all your project files
3. The README.md should display the project description

## Future Updates

To push future changes:

```bash
# Add changes
git add .

# Commit with a descriptive message
git commit -m "Add new feature: patient search functionality"

# Push to remote repository
git push origin main
```

## Branch Management

For feature development:

```bash
# Create and switch to a new branch
git checkout -b feature/new-analytics

# Make your changes, then commit
git add .
git commit -m "Add advanced analytics dashboard"

# Push the branch
git push origin feature/new-analytics

# Create a pull request on GitHub/GitLab/Bitbucket
```

## Common Git Commands

```bash
# Check status
git status

# View commit history
git log --oneline

# Create a new branch
git checkout -b branch-name

# Switch branches
git checkout main

# Merge a branch
git merge feature-branch

# Pull latest changes
git pull origin main

# View remote repositories
git remote -v
```

## Troubleshooting

### Authentication Issues
If you encounter authentication issues:

1. **HTTPS**: Use personal access tokens instead of passwords
2. **SSH**: Set up SSH keys for your Git provider

### Large Files
If you have large medical scan files:

1. Use Git LFS (Large File Storage)
```bash
git lfs install
git lfs track "*.dcm"
git lfs track "*.jpg"
git add .gitattributes
```

### Ignore Files
Create a `.gitignore` file to exclude sensitive or unnecessary files:

```
# Dependencies
node_modules/

# Build outputs
dist/
build/

# Environment variables
.env
.env.local

# IDE files
.vscode/
.idea/

# OS files
.DS_Store
Thumbs.db

# Logs
*.log
```

## Security Notes

- Never commit sensitive data like API keys or passwords
- Use environment variables for configuration
- Add `.env` files to `.gitignore`
- Consider using Git hooks for automated testing

---

**Need Help?**
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [GitLab Documentation](https://docs.gitlab.com/)