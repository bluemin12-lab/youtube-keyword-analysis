# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Status

This directory is **empty** as of initialization — only this `CLAUDE.md` and a placeholder `ddd` file exist. The project has not been scaffolded yet, so there is no `package.json`, no source tree, and no commands to run. Update this file once the codebase is bootstrapped.

## Intended Project

- **Purpose**: Tool for analyzing YouTube videos and channels (metadata, comparisons, insights).
- **Planned stack**: Vite + React + TypeScript (matches the user's other YouTube-related projects in `c:/Users/User/Desktop/`, e.g. `youtube-channel-dashboard/`, the deleted `plz/`, and `youtube-video-showdown/` — these are useful references for conventions when scaffolding).

When scaffolding, prefer the same toolchain the user already uses elsewhere on this machine unless told otherwise.

## Git Context (Important)

This folder is **not** its own git repository. It is tracked as part of a single large git repo rooted at `C:/Users/User/` (the user's Windows home directory), which also tracks `.claude/`, `Desktop/`, `Documents/`, and many other unrelated projects.

Implications:
- `git status` from here will list deletions and untracked files across the entire home directory, not just this folder. Treat that noise as expected, not as work in progress for this project.
- Scope `git add` and diffs to `c:/Users/User/Desktop/youtube/` explicitly. Never run `git add -A` or `git add .` from a parent directory — it will sweep in unrelated personal files.
- The current branch is `main`; remote is `origin` (also configured: `cardd`, `suno`). Recent commits on this branch belong to a different project (a Todo Calendar app under `Desktop/ㅇㅇ/`), not to this folder.

## When You Have More to Document

Once the project is scaffolded, replace the "Status" and "Intended Project" sections with:
- Actual run/build/lint/test commands (from `package.json` scripts).
- The real architecture — focus on cross-file structure that isn't obvious from a single file (e.g., how API client / state / views connect, where YouTube API auth is handled).
- Any project-specific conventions a fresh agent couldn't infer from reading one file.

Do not document things that are obvious from reading the code or from standard Vite/React/TS conventions.

---

# Behavioral Guidelines (from andrej-karpathy-skills)

Source: https://github.com/multica-ai/andrej-karpathy-skills

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.