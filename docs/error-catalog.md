# Error Catalog

Standardized classification of operational, simulation, and pipeline failure modes.

| Error Code | Subsystem | Severity | Meaning & Remediation |
| --- | --- | --- | --- |
| `ERR_SIM_PURITY_BREACH` | Simulation Engine | Critical | Non-deterministic dependency (e.g. `Math.random()`, `Date.now()`, DOM globals) introduced into `src/sim/`. Revert to seeded PRNG. |
| `ERR_CONTENT_SCHEMA_INVALID` | Content Pipeline | High | Content Pack YAML fails JSON schema validation. Run `npm run content:validate` to pinpoint invalid properties. |
| `ERR_SPEC_ANCHOR_MISSING` | Living Specs | High | Spec folder exists under `openspec/specs/` without a corresponding entry in `docs/feature-map.md`. Update feature map first. |
| `ERR_BANNED_SYNONYM_FOUND` | Doc Governance | High | Prohibited terminology from `docs/glossary.md` detected in a spec file. Run `npm run lint:docs`. |
| `ERR_PERSONA_UNDEFINED` | Doc Governance | High | Spec file references an unrecognized `@persona:` tag. Define the persona in `docs/personas.md` or use a defined one. |
| `ERR_VERIFY_HARNESS_TAMPER` | Ring 1 Guardrail | Critical | Agent attempted to edit verification harness files (`tools/`, `scripts/capture-portrait-evidence.mjs`) to force green checks. Blocked by pre-tool guard. |
| `ERR_BASELINE_PARITY_MISMATCH` | Content Runtime | High | Bundled content baseline hash diverges from generated baseline hashes. Run `npm run gen:baseline`. |
| `ERR_REV_CAT_ENTITLEMENT_SYNC` | Billing / Plus | Medium | Failed to fetch RevenueCat customer info offline. Rely on cached entitlement status from local storage. |
| `ERR_DOG_RECORD_SCHEMA_DRIFT` | Local Storage | Medium | Local AsyncStorage dog payload failed migration check. Verify schema version in `src/shell/dogRecord.ts`. |
