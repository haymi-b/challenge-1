# Instructor Guide

## Hidden solution overview

This lab is designed to feel like a real inherited repository. The instructor can guide students through a progression of Git scenarios without giving them direct commands.

## Exact Git commands to use

### Level 1

```bash
git init
git status
git add .
git commit -m "chore: scaffold task api"
```

### Level 2

```bash
git branch feature/login
git switch feature/login
git checkout -b feature/task-search
git switch main
git cherry-pick <commit>
```

### Level 3

```bash
git log --graph --oneline --decorate --all
git rebase -i HEAD~3
git reset --soft HEAD~2
git reset --mixed HEAD~1
git restore --staged <file>
```

### Level 4

```bash
git merge feature/login
git status
git add src/config/config.js
git commit -m "merge: resolve config conflict"
```

### Level 5

```bash
git rebase -i HEAD~4
git commit --amend -m "feat(auth): add login flow"
```

### Level 6

```bash
git reflog
git branch recovered-hotfix <sha>
```

### Level 7

```bash
git bisect start
git bisect bad
git bisect good <good-sha>
git bisect reset
git revert <sha>
```

### Level 8

```bash
git tag v1.0.0
git remote add origin /path/to/remote.git
git fetch origin
git pull --rebase origin main
git push origin release/v1 --follow-tags
git push origin main --force-with-lease
```

## Expected graph after each level

- After level 2: multiple feature branches diverge from main.
- After level 3: feature branches have clean, meaningful history.
- After level 4: a merge commit exists with conflict resolution.
- After level 5: feature branches show squashed commits and clearer messages.
- After level 6: the deleted branch or lost commit is recovered.
- After level 7: the hotfix branch contains the fix and release is protected.
- After level 8: release/v1 and main both contain the tag and release commit.

## Common mistakes

- Using git add . when only intended files should be staged.
- Resetting with --hard too early and losing work.
- Reverting the wrong commit.
- Pushing without checking branch divergence.
- Forgetting to pull with rebase before a release branch merge.

## Recovery steps

- Recover lost commits with git reflog.
- Recover a stash with git stash list and git stash pop.
- Recover a detached HEAD with git switch -.
- Recover a deleted branch with git branch <name> <sha>.

## Explanations

The challenge is intentionally designed so students must decide which Git tool is appropriate for each situation. The repository behaves like a real service with realistic branch names, commits, and merge conflicts.
