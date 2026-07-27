# Git History Plan

## Intended repository story

The repository starts as a simple API scaffold. Over time, different developers add work on branches that do not line up with the intended feature boundaries.

## Branch plan

- main: stable baseline and canonical history
- feature/login: authentication improvements and login endpoint work
- feature/task-search: task listing/search improvements
- feature/user-profile: profile endpoint work
- bugfix/password-validation: credential validation fix
- hotfix/token-expiry: urgent production authentication fix
- release/v1: release branch for version 1.0.0

## Expected commit patterns

- feat(auth): add JWT login
- fix(tasks): remove duplicate IDs
- refactor(config): simplify env loader
- debug: temporary console logs
- WIP: user validation
- hotfix(auth): restore token expiry handling
- release: prepare v1.0.0

## Suggested branch timeline

1. Create initial commit on main.
2. Create feature/login and commit login work.
3. Create feature/task-search and commit search work.
4. Create feature/user-profile and commit profile work.
5. Create bugfix/password-validation and commit validation fix.
6. Create hotfix/token-expiry and commit urgent fix.
7. Merge work into release/v1 after resolving conflicts.
8. Tag the release and push to a bare remote.

## Instructor notes

The Git commands students should naturally use include:

- git init
- git status
- git add
- git commit
- git branch
- git switch
- git checkout
- git log
- git log --graph
- git diff
- git stash
- git stash pop
- git restore
- git reset --soft
- git reset --mixed
- git reset --hard
- git revert
- git merge
- git rebase -i
- git cherry-pick
- git reflog
- git bisect
- git tag
- git blame
- git remote
- git fetch
- git pull
- git push
- git push --force-with-lease
