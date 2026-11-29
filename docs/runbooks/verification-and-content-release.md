# Runbook: Verification & Content Release

This runbook guides engineers and automated agents through the complete verification, baseline generation, and release preparation pipeline for LeadMate.

## 1. Local Pre-Flight Check

Run all static analysis and unit tests:

```bash
# 1. Check doc governance (glossary synonyms, persona tags, 1:1 feature map anchoring)
npm run lint:docs

# 2. Check TypeScript types across shell and Phaser bundle
npm run typecheck

# 3. Run full Jest test suite (unit tests, simulation purity, screen models)
npm test
```

## 2. Content Pack Validation

When updating or adding lessons, minigame boards, or scenarios in `content/`:

```bash
# Validate YAML files against JSON schema
npm run content:validate

# Rebuild local packs for development
npm run content:build -- --channel beta

# Run release check on content integrity
npm run content:release-check
```

## 3. Simulator Bundle Embedding & Asset Generation

When updating the Phaser simulation canvas or HUD art:

```bash
# 1. Regenerate HUD tokens and compile single-file bundle
npm run sim:build

# 2. Embed the compiled bundle into React Native asset storage
npm run sim:embed

# 3. Regenerate simulation baselines and pack media
npm run gen:baseline
npm run gen:pack-media
```

## 4. Release Preparation

Execute the full automated release pipeline:

```bash
npm run release:prepare
```

This performs bundle embedding, baseline hash generation, media packaging, and strict content release validation in sequence.
