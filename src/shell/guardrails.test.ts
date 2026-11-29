import { execSync } from 'node:child_process';
import * as path from 'node:path';

describe('AI-Native Guardrails', () => {
  const REPO_ROOT = path.resolve(__dirname, '../..');
  const HOOK_PATH = path.join(REPO_ROOT, '.agents/hooks/pre-tool-guard.sh');
  const LINT_DOCS_PATH = path.join(REPO_ROOT, 'scripts/lint-docs.mjs');

  function runHook(filePath: string, env: Record<string, string> = {}): { status: number; stdout: string; stderr: string } {
    try {
      const stdout = execSync(`"${HOOK_PATH}" "${filePath}"`, {
        cwd: REPO_ROOT,
        env: { ...process.env, ...env },
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe'],
      });
      return { status: 0, stdout, stderr: '' };
    } catch (err: any) {
      return {
        status: err.status ?? 1,
        stdout: err.stdout?.toString() ?? '',
        stderr: err.stderr?.toString() ?? '',
      };
    }
  }

  function runHookWithStdin(payload: string, env: Record<string, string> = {}): { status: number; stdout: string; stderr: string } {
    try {
      const stdout = execSync(`"${HOOK_PATH}"`, {
        cwd: REPO_ROOT,
        input: payload,
        env: { ...process.env, ...env },
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe'],
      });
      return { status: 0, stdout, stderr: '' };
    } catch (err: any) {
      return {
        status: err.status ?? 1,
        stdout: err.stdout?.toString() ?? '',
        stderr: err.stderr?.toString() ?? '',
      };
    }
  }

  describe('Pre-tool Hook (.agents/hooks/pre-tool-guard.sh)', () => {
    it('allows normal source code edits', () => {
      const res = runHook('src/shell/learning.ts');
      expect(res.status).toBe(0);
    });

    it('blocks edits to verification harness without ALLOW_VERIFY_EDIT=1', () => {
      const res = runHook('scripts/capture-portrait-evidence.mjs', { ALLOW_VERIFY_EDIT: '0' });
      expect(res.status).toBe(2);
      expect(res.stderr).toContain('BLOCKED');
      expect(res.stderr).toContain('verification harness');
    });

    it('allows edits to verification harness when ALLOW_VERIFY_EDIT=1 is explicitly set', () => {
      const res = runHook('scripts/capture-portrait-evidence.mjs', { ALLOW_VERIFY_EDIT: '1' });
      expect(res.status).toBe(0);
    });

    it('collapses path traversal tricks attempting to reach verification harness', () => {
      const res = runHook('src/../scripts/capture-portrait-evidence.mjs', { ALLOW_VERIFY_EDIT: '0' });
      expect(res.status).toBe(2);
      expect(res.stderr).toContain('BLOCKED');
    });

    it('parses JSON hook payload from stdin', () => {
      const payload = JSON.stringify({ tool_input: { file_path: 'scripts/capture-portrait-evidence.mjs' } });
      const res = runHookWithStdin(payload, { ALLOW_VERIFY_EDIT: '0' });
      expect(res.status).toBe(2);
      expect(res.stderr).toContain('BLOCKED');
    });

    it('allows mapped spec folder anchored in docs/feature-map.md', () => {
      const res = runHook('openspec/specs/daily-walk/spec.md');
      expect(res.status).toBe(0);
    });

    it('blocks spec folder not anchored in docs/feature-map.md', () => {
      const res = runHook('openspec/specs/unmapped-orphan-feature/spec.md');
      expect(res.status).toBe(2);
      expect(res.stderr).toContain('BLOCKED');
      expect(res.stderr).toContain('does not match any top-level section in docs/feature-map.md');
    });
  });

  describe('Doc Governance Linter (scripts/lint-docs.mjs)', () => {
    it('passes cleanly on current repo documentation', () => {
      const stdout = execSync(`node "${LINT_DOCS_PATH}"`, {
        cwd: REPO_ROOT,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe'],
      });
      expect(stdout).toContain('Doc lint passed');
    });
  });
});
