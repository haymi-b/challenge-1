# Git Training Lab: Task API

## Overview

You joined a backend team that inherited a partially finished Task API. The repository history is messy, several features were started on the wrong branches, and a production incident suggests that a recent change introduced an authentication regression.

Your mission is to stabilize the server, recover missing work, clean the history, and prepare a release branch.

## Challenge duration

60–90 minutes.

## Rules

- Use the repository exactly as a real team would.
- Do not rewrite history unless the scenario calls for it.
- Prefer the Git command that makes the most sense for the situation.
- Keep the application working with npm install and npm start.

## Level 1 — Repository setup

### Scenario

The team has just handed you the repository. The project exists, but there is no clear history and a few files are untracked.

### Goal

Initialize the repository, inspect the state, and prepare the first commit.

### Expected outcome

- The repository has a working initial commit.
- The app runs locally.
- You can explain the difference between tracked and untracked files.

### Skills

- git init
- git status
- git add
- git commit

---

## Level 2 — Feature branches

### Scenario

The team started three features before the previous developer left:

- feature/login
- feature/task-search
- feature/user-profile

The code for login and task search exists, but each feature was committed on the wrong branch.

### Goal

Create the correct branches, move commits to the correct place, and keep the main branch clean.

### Expected outcome

- feature/login contains the login-related work.
- feature/task-search contains the search-related work.
- feature/user-profile contains the user profile work.
- The main branch remains stable.

### Skills

- git branch
- git switch
- git checkout
- git cherry-pick
- git log

---

## Level 3 — Accidental commits

### Scenario

A developer committed a temporary debug change and a WIP commit directly to the wrong branch. The team wants the branch history to be useful.

### Goal

Inspect history, identify the bad commits, and rewrite the branch cleanly.

### Expected outcome

- The debug commit is removed from the feature branch history.
- The WIP work is either cleaned up or moved to a separate branch.
- The branch still contains the actual feature work.

### Skills

- git log
- git log --graph
- git rebase -i
- git reset
- git restore

---

## Level 4 — Merge conflicts

### Scenario

A feature branch and main both changed the same configuration file and the same validation logic. The merge cannot proceed automatically.

### Goal

Resolve the conflict, preserve both intended changes, and complete the merge.

### Expected outcome

- The merge completes successfully.
- The conflict is resolved in a sensible way.
- The final code still runs.

### Skills

- git merge
- merge conflicts
- git status
- git add
- git commit

---

## Level 5 — History cleanup

### Scenario

The team wants a cleaner branch that shows only meaningful commits before merging into release.

### Goal

Squash or reorder commits to create a polished history.

### Expected outcome

- The branch contains a concise commit history.
- The messages are clear and follow a conventional style.
- The feature still works.

### Skills

- interactive rebase
- squash commits
- git rebase -i
- git commit --amend

---

## Level 6 — Recovering deleted commits

### Scenario

A developer deleted a branch by mistake after a hotfix was created. The hotfix must be recovered.

### Goal

Use the reflog and recovery tools to recover the missing work.

### Expected outcome

- The lost branch or commit is recovered.
- The work is reattached to a branch.

### Skills

- git reflog
- git branch
- git switch
- git checkout

---

## Level 7 — Production hotfix

### Scenario

Production authentication is failing because a token expiry check is wrong. The bug was introduced earlier, and the team needs an urgent fix.

### Goal

Find the buggy commit, fix it, and ship a hotfix safely.

### Expected outcome

- The issue is fixed.
- The hotfix is applied to the release branch.
- The fix is documented with a clear commit message.

### Skills

- git bisect
- git revert
- git checkout
- git cherry-pick
- git tag

---

## Level 8 — Release preparation

### Scenario

The team is preparing v1.0.0. A remote repository exists and the release branch is behind the main branch.

### Goal

Prepare the release branch, tag it, and publish the changes.

### Expected outcome

- The release branch contains the correct commits.
- A release tag is created.
- The release is pushed to the remote.

### Skills

- git tag
- git remote
- git fetch
- git pull
- git push
- git blame
- force-with-lease

---

## Bonus events

At random points in the lab, the instructor may trigger one of the following:

- The release branch was deleted.
- A commit disappeared from the reflog.
- Someone force-pushed a branch.
- A stash contains work that needs to be recovered.
- The deployment tag points to the wrong commit.

Resolve each event using Git rather than restarting.
