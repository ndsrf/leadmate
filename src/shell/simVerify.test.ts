import { execSync } from 'node:child_process';
import * as path from 'node:path';

describe('leadmate-verify CLI & Contract Verification', () => {
  const REPO_ROOT = path.resolve(__dirname, '../..');
  const CLI_PATH = path.join(REPO_ROOT, 'tools/leadmate-verify/index.mjs');

  it('runs headless browser verification and returns clean simulation snapshot', () => {
    const stdout = execSync(`node "${CLI_PATH}" status --snapshot`, {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    const parsed = JSON.parse(stdout);
    expect(parsed.status).toBe('ok');
    expect(parsed.command).toBe('status');
    expect(parsed.console_errors).toEqual([]);
    expect(parsed.sim_state).not.toBeNull();
    expect(typeof parsed.sim_state.time).toBe('number');
    expect(['calm', 'alert', 'reactive']).toContain(parsed.sim_state.reaction_tier);
    expect(typeof parsed.sim_state.is_paused).toBe('boolean');
  }, 15000);

  it('supports pause and resume actions cleanly', () => {
    const pauseOut = execSync(`node "${CLI_PATH}" pause --snapshot`, {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    const parsedPause = JSON.parse(pauseOut);
    expect(parsedPause.status).toBe('ok');
    expect(parsedPause.sim_state.is_paused).toBe(true);

    const resumeOut = execSync(`node "${CLI_PATH}" resume --snapshot`, {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    const parsedResume = JSON.parse(resumeOut);
    expect(parsedResume.status).toBe('ok');
    expect(parsedResume.sim_state.is_paused).toBe(false);
  }, 20000);

  it('supports mark action cleanly', () => {
    const markOut = execSync(`node "${CLI_PATH}" mark --snapshot`, {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    const parsedMark = JSON.parse(markOut);
    expect(parsedMark.status).toBe('ok');
    expect(parsedMark.command).toBe('mark');
    expect(parsedMark.console_errors).toEqual([]);
    expect(parsedMark.sim_state).not.toBeNull();
  }, 20000);
});
