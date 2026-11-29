# Agent Adapters

This document specifies how to wire different agent harnesses (Antigravity, Claude Code, Cursor, Orca) to LeadMate's Tier 1 context architecture.

## 1. Antigravity CLI (`agy`)

- **Context Reading:** `agy` reads `AGENTS.md` automatically at repository root.
- **Pre-tool Guard:** The pre-tool hook in `.agents/hooks/pre-tool-guard.sh` protects verification harnesses and checks 1:1 OpenSpec feature map anchoring.
- **Model Routing:**
  - Lightweight/deterministic tasks: `gemini-3.8-flash-high`.
  - Architecture, verification, and code review: `gemini-4-carbon-high` or `gemini-pro-orchestrator`.

## 2. Claude Code (`claude`)

- **Configuration:** Claude reads `CLAUDE.md` and `AGENTS.md`.
- **Ignore Rules:** Exclude archived changes and build artifacts via `.claudeignore` (which mirrors `.cursorignore`).
- **Pre-tool Guard:** Wire `.agents/hooks/pre-tool-guard.sh` as an agent pre-tool hook in settings.

## 3. Cursor

- **Ignore Rules:** Put ignore patterns in `.cursorignore`:
  ```
  openspec/changes/archive/**
  bundle/dist/**
  .expo/**
  assets/content/media/**
  node_modules/**
  ```
- **Rules File:** `.cursorrules` should point agents to `AGENTS.md` and `docs/feature-map.md`.

## 4. Orca Orchestration Environment

- **Worktree Isolation:** Run parallel tasks in dedicated git worktrees (`git worktree add <path> <branch>`) to prevent file collisions during simultaneous agent turns.
- **Model Pinning:** Pin fast models for doc generation/linting and reasoning models for complex refactors and verification.
