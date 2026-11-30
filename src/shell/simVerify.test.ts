import { execSync } from 'node:child_process';
import * as path from 'node:path';

describe('leadmate-verify CLI & Contract Verification', () => {
  const REPO_ROOT = path.resolve(__dirname, '../..');
  const CLI_PATH = path.join(REPO_ROOT, 'tools/leadmate-verify/index.mjs');

  function runCli(args: string) {
    const stdout = execSync(`node "${CLI_PATH}" ${args} --snapshot`, {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    return JSON.parse(stdout);
  }

  it('runs headless browser verification and returns clean simulation snapshot', () => {
    const parsed = runCli('status');
    expect(parsed.status).toBe('ok');
    expect(parsed.command).toBe('status');
    expect(parsed.console_errors).toEqual([]);
    expect(parsed.sim_state).not.toBeNull();
    expect(typeof parsed.sim_state.time).toBe('number');
    expect(['calm', 'alert', 'reactive']).toContain(parsed.sim_state.reaction_tier);
    expect(typeof parsed.sim_state.is_paused).toBe('boolean');
  }, 15000);

  it('supports pause and resume actions cleanly', () => {
    const parsedPause = runCli('pause');
    expect(parsedPause.status).toBe('ok');
    expect(parsedPause.sim_state.is_paused).toBe(true);

    const parsedResume = runCli('resume');
    expect(parsedResume.status).toBe('ok');
    expect(parsedResume.sim_state.is_paused).toBe(false);
  }, 20000);

  it('supports mark action cleanly', () => {
    const parsedMark = runCli('mark');
    expect(parsedMark.status).toBe('ok');
    expect(parsedMark.command).toBe('mark');
    expect(parsedMark.console_errors).toEqual([]);
    expect(parsedMark.sim_state).not.toBeNull();
  }, 20000);

  it('supports move action to freely move in simulator', () => {
    const parsedMove = runCli('move --direction forward --seconds 0.5');
    expect(parsedMove.status).toBe('ok');
    expect(parsedMove.command).toBe('move');
    expect(parsedMove.sim_state).not.toBeNull();
    expect(parsedMove.sim_state.distance_walked).toBeGreaterThan(0);
    expect(parsedMove.sim_state.handler).not.toBeNull();

    const parsedJoy = runCli('move --direction 0.5,0.5 --seconds 0.5');
    expect(parsedJoy.status).toBe('ok');
    expect(parsedJoy.command).toBe('move');
    expect(parsedJoy.sim_state).not.toBeNull();
    expect(parsedJoy.sim_state.distance_walked).toBeGreaterThan(0);
  }, 25000);

  it('supports cue action to call cues in simulator', () => {
    const parsedCue = runCli('cue --cue lets-go');
    expect(parsedCue.status).toBe('ok');
    expect(parsedCue.command).toBe('cue');
    expect(parsedCue.sim_state).not.toBeNull();
  }, 20000);

  it('supports shell command to inspect outside-the-simulator shell', () => {
    const parsedShell = runCli('shell');
    expect(['ok', 'unreachable']).toContain(parsedShell.status);
    expect(parsedShell.command).toBe('shell');
  }, 20000);
});
