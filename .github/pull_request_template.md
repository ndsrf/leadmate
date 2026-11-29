## Summary

<!-- Briefly describe what changed and why. -->

## AI Assistance

<!-- Agents write code; humans own it. Be explicit so reviewers know where to look hardest. -->

- Agent/tooling used: <!-- e.g. Antigravity, Claude Code, Cursor, none -->
- Parts generated or heavily edited by an agent: <!-- files / areas -->
- What I personally verified (beyond green CI): <!-- e.g. inspected physics loop, checked debrief payload, tested in simulator -->

## Spec & Feature Map Alignment

- [ ] Linked canonical feature section(s) in `docs/feature-map.md`: <!-- e.g. daily-walk, leash-physics, barkdoku-puzzle -->
- [ ] Updated existing 1:1 living spec delta in `openspec/specs/<feature>/spec.md` (no orphan spec folders created)
- [ ] Used only canonical terms from `docs/glossary.md` and valid `@persona:` tags from `docs/personas.md`

## Verification Evidence

- [ ] Attached simulation test or verification evidence (screenshots / test output / debrief JSON)
- [ ] If Content Packs changed: `npm run content:release-check` passes
- [ ] If simulator bundle changed: `npm run release:prepare` completed without drift

```json
// Paste verification output or debrief payload summary here
```

## Automated Quality Gates

- [ ] `npm run lint:docs` passes (glossary, personas, 1:1 feature map anchoring)
- [ ] `npm run typecheck` passes (both Expo shell and Phaser bundle)
- [ ] `npm test` passes (3900+ tests green)
- [ ] No unapproved weakening of `.agents/hooks/pre-tool-guard.sh` or CODEOWNERS protected areas
