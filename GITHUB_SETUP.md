# GitHub setup (Windows)
Install Git from git-scm.com, then create an **empty** repository on github.com (no README). Choose Private if the photos should not be public.

Open Command Prompt:
```
cd "path\to\wyf-new-year-2027"
git config --global user.name "YOUR NAME"
git config --global user.email "YOUR EMAIL"
git init
git add .
git commit -m "Initial WYF Christmas and New Year website"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```
Replace the capitalised words with your own details.

## Later updates
```
git add .
git commit -m "Describe your change"
git push
```
