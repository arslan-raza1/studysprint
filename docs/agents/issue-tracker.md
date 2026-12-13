# Issue Tracker

This repo uses **local markdown** for issue tracking.

## Location

Issues live under `.scratch/<feature>/issue.md`.

## Creating an issue

Create a directory under `.scratch/` named for the feature or bug, then add an `issue.md`:

```
.scratch/
  add-auth/
    issue.md
  fix-login-bug/
    issue.md
```

## Issue format

```markdown
# <title>

**Status**: open | in-progress | done | wontfix
**Priority**: low | medium | high | critical

## Description

<description>

## Acceptance criteria

- [ ] ...
```

## Closing an issue

Update `Status` to `done` or `wontfix`. Optionally move to `.scratch/_archive/`.
